import base64
import os

from extract_text import extract_text_from_pdf
from preprocess import clean_text
from embedder import TextEmbedder
from matcher import calculate_similarity

from skills import load_skills, extract_skills
from skill_matcher import skill_match_score
from experience import extract_experience, experience_score

from fastapi import FastAPI, UploadFile, File, Form
from typing import List

RESUME_FOLDER = "../data/resumes/"
embedder = TextEmbedder()
SKILL_FILE = "../data/skills.txt"
skills_list = load_skills(SKILL_FILE)

app=FastAPI()

@app.post("/processResume")
async def process_resume(
    job_description: str = Form(...),
    files: List[UploadFile] = File(...)
): # Receives the list of PDFs
    print("In python")

    jd_text = clean_text(job_description)
    jd_skills = extract_skills(jd_text, skills_list)
    jd_experience = extract_experience(jd_text)

    jd_embedding = embedder.embed(jd_text)
    results = []

    for file in files:
        pdf_content = await file.read()
        pdf_base64 = base64.b64encode(pdf_content).decode('utf-8')
        resume_text = clean_text(extract_text_from_pdf(pdf_content))

        resume_embedding = embedder.embed(resume_text)
        semantic_score = calculate_similarity(jd_embedding, resume_embedding)

        resume_skills = extract_skills(resume_text, skills_list)
        skill_score = skill_match_score(jd_skills, resume_skills)

        resume_exp = extract_experience(resume_text)
        exp_score = experience_score(jd_experience, resume_exp)

        final_score = round(
            (0.55 * float(semantic_score)) +
            (0.30 * float(skill_score)) +
            (0.15 * float(exp_score)), 2
        )
        status = ""
        if(final_score>=90): status="Perfect-fit";
        elif(final_score>=80): status="Highly-Recommended"
        elif(final_score>=60): status="Recommended"
        elif(final_score>=40): status="Potential"
        else: status="Not recommended";
        results.append({
            "candidate-name": file.filename,
            "status":status,
            "aiScore": float(final_score),
            "pdfData":pdf_base64,
            "contentType": "application/pdf"
        })
    results.sort(key=lambda x: x["aiScore"], reverse=True)
    print("\n===== FINAL RANKING =====")
    for r in results:
        print(
            f"{r['candidate-name']} | "
            f"Final: {r['aiScore']}% | "
            f"Status: {r['status']}% | "
        )
    return results;
