package com.ananth.resumeScreening.service;


import com.ananth.resumeScreening.model.ResumeModel;
import com.ananth.resumeScreening.repository.ResumeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class ResumeService {
    @Autowired
    ResumeRepo repo;

    public ResumeService(ResumeRepo repo){
        this.repo=repo;
    }


    public ResumeModel addNamePdf(String n, MultipartFile file) throws IOException {
        ResumeModel r=new ResumeModel();
        r.setName(n);
        r.setPdf(file.getBytes());
//        r.setPdfName(file.getOriginalFilename());
//        r.setPdfType(file.getContentType());
        return repo.save(r);
    }

    public List<ResumeModel> getAllUsers() {
        return repo.findAll();
    }

    public List<ResumeModel> sendresumeToAi(String jobDescription, MultipartFile[] resumes) throws IOException {
        repo.truncateTable();
        ResumeModel rm=new ResumeModel();

        RestTemplate restTemplate = new RestTemplate();
        String pythonUrl = "http://localhost:8000/processResume";

        // 1. Headers MUST be multipart/form-data
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        // 2. Prepare Body
        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("job_description", jobDescription);

        for (MultipartFile resume : resumes) {
            // Converting MultipartFile to a Resource that includes the filename
            body.add("files", resume.getResource());
            //System.out.println(resume+" \n\n\n");
        }

        // 3. Wrap request
        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(pythonUrl, requestEntity, String.class);
            //System.out.println("AI Response: " + response.getBody()+" \n"+jobDescription);
            // Map your JSON response back to ResumeModel list here

            //        To return the PDF content along with the scores from FastAPI, you need to encode the binary PDF data as a Base64 string. Since JSON (which FastAPI returns) cannot handle raw binary bytes, Base64 is the standard way to "wrap" a file inside a JSON response.
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response.getBody());

            List<ResumeModel> savedResumes = new ArrayList<>();

            for (JsonNode node : root) {
                ResumeModel resume = new ResumeModel();
                resume.setName(node.get("candidate-name").asText());
                resume.setStatus(node.get("status").asText());
                resume.setScore(node.get("aiScore").asFloat());

                // DECODE the Base64 string back to byte array
                String base64Pdf = node.get("pdfData").asText();
                byte[] pdfBytes = java.util.Base64.getDecoder().decode(base64Pdf);
                resume.setPdf(pdfBytes);

                savedResumes.add(repo.save(resume));
            }
            return savedResumes;
        } catch (Exception e) {
            System.err.println("Error calling AI service: " + e.getMessage());
            throw e;
        }
    }

    public ResponseEntity<?> getPdf(Integer id) {
        ResumeModel rm=repo.findById(id).orElse(new ResumeModel());
        byte[] pdfcontent=rm.getPdf();
        // 3. Set headers so the browser knows it's a PDF
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);

        // "inline" opens it in the browser tab instead of downloading it
        headers.setContentDispositionFormData("inline", rm.getName());
        System.out.println("In server");
        return new ResponseEntity<>(pdfcontent, headers, HttpStatus.OK);
    }
}
