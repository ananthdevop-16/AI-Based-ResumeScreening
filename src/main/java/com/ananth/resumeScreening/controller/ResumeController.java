package com.ananth.resumeScreening.controller;

import com.ananth.resumeScreening.model.ResumeModel;
import com.ananth.resumeScreening.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class ResumeController {

    @Autowired
    ResumeService service;
    public ResumeController(ResumeService service){
        this.service=service;
    }

    @GetMapping("/")
    public ResponseEntity<List<ResumeModel>>greet(){
        List<ResumeModel> getAllUsers=service.getAllUsers();
        return new ResponseEntity<>(getAllUsers, HttpStatus.OK);
    }

    @PostMapping("/upload")
    public ResponseEntity<?> resumegetter(@RequestParam("job_description") String jd,
                                          @RequestParam("files") MultipartFile[] files){
        System.out.println("IN controller");
        try{
            List<ResumeModel> result=service.sendresumeToAi(jd,files);
            return new ResponseEntity<>(result,HttpStatus.OK);
        }
        catch(Exception e){
            return new ResponseEntity<>(new ResumeModel(),HttpStatus.NOT_FOUND);
        }
    }
        @PostMapping("/")
        public ResponseEntity<ResumeModel> adduser(@RequestParam("name") String data, @RequestParam("file")MultipartFile file)
        {
            //
            try{
                ResumeModel rm=service.addNamePdf(data,file);
                return new ResponseEntity<>(rm,HttpStatus.OK);
            }
            catch(Exception e){
                return new ResponseEntity<>(new ResumeModel(),HttpStatus.BAD_REQUEST);
            }
        }

    @GetMapping("/viewPdf/{id}")
    public ResponseEntity<?>getPdf(@PathVariable Integer id){

        return service.getPdf(id);
    }
}
