def skill_match_score(jd_skills, resume_skills):
    if not jd_skills:
        return 0

    matched = jd_skills.intersection(resume_skills)
    return (len(matched) / len(jd_skills)) * 100