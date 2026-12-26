const Application = require("../models/applicationModel");

function percentage(part, total) {
    return total ? Number(((part / total) * 100).toFixed(2)) : 0;
}

async function getApplicationAnalytics() {
    const applications = await Application.find()
        .select("company status rounds createdAt")
        .populate("company", "name")
        .lean();

    const statusCounts = {
        Applied: 0,
        Shortlisted: 0,
        Selected: 0,
        Rejected: 0
    };

    const companies = new Map();
    const rounds = new Map();

    for (const app of applications) {
        if (app.status in statusCounts) {
            statusCounts[app.status]++;
        }

        const companyId = app.company ?
            app.company._id.toString() :
            "unknown";

        const companyName = app.company ?
            app.company.name :
            "Company unavailable";

        if (!companies.has(companyId)) {
            companies.set(companyId, {
                name: companyName,
                applications: 0,
                selected: 0,
                monthly: {}
            });
        }

        const company = companies.get(companyId);
        company.applications++;

        if (app.status === "Selected") {
            company.selected++;
        }

        if (app.createdAt) {
            const month = new Date(app.createdAt)
                .toISOString()
                .slice(0, 7);

            company.monthly[month] =
                (company.monthly[month] || 0) + 1;
        }

        for (const round of app.rounds || []) {
            if (!round.name) continue;

            const name = round.name.trim().toLowerCase();

            if (!rounds.has(name)) {
                rounds.set(name, {
                    name: round.name,
                    passed: 0,
                    failed: 0,
                    pending: 0
                });
            }

            const count = rounds.get(name);

            if (round.result === "Passed") {
                count.passed++;
            } else if (round.result === "Failed") {
                count.failed++;
            } else {
                count.pending++;
            }
        }
    }

    return {
        totalApplications: applications.length,
        statusCounts,
        selectionRate: percentage(
            statusCounts.Selected,
            applications.length
        ),
        companyTrends: Array.from(companies.values()),
        roundStats: Array.from(rounds.values()).map(round => ({
            ...round,
            passRate: percentage(
                round.passed,
                round.passed + round.failed
            )
        }))
    };
}

module.exports = getApplicationAnalytics;