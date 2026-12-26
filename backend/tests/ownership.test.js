const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = "test-only-secret";

const app = require("../app");
const Application = require("../models/applicationModel");

test("Student cannot withdraw another student's application", async(t) => {
    const studentId = "507f1f77bcf86cd799439011";
    const applicationId = "507f1f77bcf86cd799439012";
    const otherStudentId = "507f1f77bcf86cd799439013";

    const token = jwt.sign({ id: studentId, role: "student" },
        process.env.JWT_SECRET
    );

    const deleteMock = t.mock.method(
        Application,
        "findOneAndDelete",
        async(filter) => {
            if (filter._id === applicationId && filter.user === otherStudentId) {
                return { _id: applicationId };
            }

            return null;
        }
    );

    const response = await request(app)
        .delete(`/api/applications/${applicationId}`)
        .set("Authorization", `Bearer ${token}`);

    assert.equal(response.status, 404);

    const filter = deleteMock.mock.calls[0].arguments[0];
    assert.equal(filter.user, studentId);
    assert.equal(filter._id, applicationId);
});