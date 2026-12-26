const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const jwt = require("jsonwebtoken");

// Sirf automated tests ke liye
process.env.JWT_SECRET = "test-only-secret";

const app = require("../app");

test("Missing token is rejected", async() => {
    const response = await request(app)
        .get("/api/analytics");

    assert.equal(response.status, 401);
});

test("Invalid token is rejected", async() => {
    const response = await request(app)
        .get("/api/analytics")
        .set("Authorization", "Bearer invalid-token");

    assert.equal(response.status, 401);
});

test("Student cannot access admin analytics", async() => {
    const token = jwt.sign({
            id: "507f1f77bcf86cd799439011",
            role: "student"
        },
        process.env.JWT_SECRET, { expiresIn: "5m" }
    );

    const response = await request(app)
        .get("/api/analytics")
        .set("Authorization", `Bearer ${token}`);

    assert.equal(response.status, 403);
});