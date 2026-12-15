import re


def calculate_score(resume):
    text = resume.lower()
    score = 0

    # Contact information - 15 marks
    if re.search(r"[\w.+-]+@[\w.-]+\.\w+", text):
        score += 10

    if re.search(r"\+?\d[\d\s()-]{8,}\d", text):
        score += 5

    # Education - 15 marks
    if any(word in text for word in [
        "education", "degree", "b.tech",
        "bachelor", "university"
    ]):
        score += 15

    # Skills - 20 marks
    if "skills" in text:
        score += 20

    # Projects or experience - 25 marks
    if "project" in text:
        score += 15

    if any(word in text for word in [
        "experience", "internship"
    ]):
        score += 10

    # Professional summary - 10 marks
    if any(word in text for word in [
        "summary", "objective", "profile"
    ]):
        score += 10

    # Action-oriented language - 15 marks
    action_words = [
        "developed", "implemented", "designed",
        "created", "managed", "improved",
        "automated", "built", "optimized"
    ]

    matches = sum(
        1 for word in action_words if word in text
    )

    score += min(matches * 3, 15)

    return min(score, 100)