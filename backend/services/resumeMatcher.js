const extractSkills = require("./skillExtractor");
const calculateMatchScore = require("../utils/matchScore");

async function matchResume({ resumeText, jobDescription, consent }) {
    if (consent !== true) {
        throw new Error("Consent required");
    }

    if (
        typeof resumeText !== "string" ||
        typeof jobDescription !== "string" ||
        !resumeText.trim() ||
        !jobDescription.trim() ||
        resumeText.length > 12000 ||
        jobDescription.length > 12000
    ) {
        throw new Error("Invalid input");
    }

    const resumeSkills = await extractSkills(resumeText);
    const jobSkills = await extractSkills(jobDescription);

    const result = calculateMatchScore(
        resumeSkills.map(skill => skill.name),
        jobSkills.map(skill => skill.name)
    );

    const findEvidence = (skills, name) => {
        const skill = skills.find(
            item => item.name.trim().toLowerCase() === name
        );

        return skill ? skill.evidence : "";
    };
    return {
        score: result.score,

        matchedSkills: result.matchedSkills.map(name => ({
            name,
            resumeEvidence: findEvidence(resumeSkills, name),
            jobEvidence: findEvidence(jobSkills, name)
        })),

        missingSkills: result.missingSkills.map(name => ({
            name,
            jobEvidence: findEvidence(jobSkills, name)
        }))
    };
}

module.exports = matchResume;