//this file is to write code about auth.test.js
import request from "supertest";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../app.js";
import User from "../models/User.js";

dotenv.config();

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();

  const uri = mongoServer.getUri();

  await mongoose.connect(uri);
});

afterEach(async () => {
  await User.deleteMany();
});

afterAll(async () => {
  await mongoose.connection.close();
  await mongoServer.stop();
});

describe("POST /api/auth/register", () => {
  test("should register user successfully", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Sanvi",
        email: "sanvi@test.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe(
      "User registered successfully"
    );
  });

  test("should fail if email already exists", async () => {
    await User.create({
      name: "Sanvi",
      email: "sanvi@test.com",
      password: "123456",
    });

    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Sanvi",
        email: "sanvi@test.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe(
      "User already exists"
    );
  });

  test("should fail with missing fields", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        email: "test@test.com",
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe(
      "All fields are required"
    );
  });
});

describe("POST /api/auth/login", () => {
  test("should login successfully", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Sanvi",
        email: "sanvi@test.com",
        password: "123456",
      });

    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "sanvi@test.com",
        password: "123456",
      });

    console.log("LOGIN RESPONSE:", res.body);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.message).toBe(
      "Login successful"
    );
  });

  test("should fail with wrong password", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Sanvi",
        email: "sanvi@test.com",
        password: "123456",
      });

    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "sanvi@test.com",
        password: "wrongpassword",
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe(
      "Invalid credentials"
    );
  });
});