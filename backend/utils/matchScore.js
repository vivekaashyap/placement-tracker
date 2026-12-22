function calculateMatchScore(resumeSkills, jobSkills) {
    const normalize = (skill) => skill.trim().toLowerCase();

    const resumeSet = new Set(resumeSkills.map(normalize));

    const requiredSkills = [
        ...new Set(jobSkills.map(normalize))
    ];

    const matchedSkills = requiredSkills.filter(
        skill => resumeSet.has(skill)
    );

    const missingSkills = requiredSkills.filter(
        skill => !resumeSet.has(skill)
    );

    const score = requiredSkills.length === 0 ?
        null :
        Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        );

    return {
        score,
        matchedSkills,
        missingSkills
    };
}

module.exports = calculateMatchScore;