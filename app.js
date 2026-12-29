// app.js - builds the Express app (no listen here, so tests can import it)
const express = require("express");
const cors = require("cors");
const Todo = require("./todo.model");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get("/", (req, res) => res.send("CSE343 Lab 10 API is running"));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/todos", async (req, res) => {
  res.json(await Todo.find());
});

app.post("/api/todos", async (req, res) => {
  if (!req.body?.title) return res.status(400).json({ error: "title is required" });
  res.status(201).json(await Todo.create({ title: req.body.title }));
});

module.exports = app;
