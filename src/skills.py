def load_skills(skill_file):
    with open(skill_file, "r") as f:
        return [line.strip().lower() for line in f.readlines()]

def extract_skills(text, skill_list):
    found = set()
    for skill in skill_list:
        if skill in text:
            found.add(skill)
    return found
