import re

def extract_experience(text):
    matches = re.findall(r'(\d+)\+?\s+years?', text)
    years = [int(m) for m in matches]
    return max(years) if years else 0

def experience_score(jd_required, candidate_years):
    if jd_required == 0:
        return 100
    return min((candidate_years / jd_required) * 100, 100)