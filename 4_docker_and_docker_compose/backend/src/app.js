import express from "express";
import cors from "cors";
import morgan from "morgan";
const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "all good's",
  });
});

app.get("/data", (req, res) => {
  const data = [
    {
      id: 1,
      name: "Rahul Kumar",
      age: 22,
      email: "rahul@gmail.com",
      city: "Patna",
      role: "Frontend Developer",
      salary: 35000,
      isActive: true,
    },
    {
      id: 2,
      name: "Priya Sharma",
      age: 24,
      email: "priya@gmail.com",
      city: "Delhi",
      role: "Backend Developer",
      salary: 45000,
      isActive: true,
    },
    {
      id: 2,
      name: "Priya Sharma",
      age: 24,
      email: "priya@gmail.com",
      city: "Delhi",
      role: "Backend Developer",
      salary: 45000,
      isActive: true,
    },
    {
      id: 3,
      name: "Aman Verma",
      age: 21,
      email: "aman@gmail.com",
      city: "Mumbai",
      role: "UI Designer",
      salary: 30000,
      isActive: false,
    },
    {
      id: 4,
      name: "Sneha Singh",
      age: 25,
      email: "sneha@gmail.com",
      city: "Bangalore",
      role: "Full Stack Developer",
      salary: 60000,
      isActive: true,
    },
    {
      id: 5,
      name: "Vikas Gupta",
      age: 23,
      email: "vikas@gmail.com",
      city: "Lucknow",
      role: "MERN Developer",
      salary: 50000,
      isActive: true,
    },
    {
      id: 6,
      name: "Anjali Kumari",
      age: 22,
      email: "anjali@gmail.com",
      city: "Ranchi",
      role: "Frontend Developer",
      salary: 38000,
      isActive: false,
    },
    {
      id: 7,
      name: "Rohit Yadav",
      age: 26,
      email: "rohit@gmail.com",
      city: "Jaipur",
      role: "DevOps Engineer",
      salary: 65000,
      isActive: true,
    },
    {
      id: 8,
      name: "Neha Mishra",
      age: 23,
      email: "neha@gmail.com",
      city: "Kolkata",
      role: "Backend Developer",
      salary: 42000,
      isActive: true,
    },
    {
      id: 9,
      name: "Karan Singh",
      age: 27,
      email: "karan@gmail.com",
      city: "Hyderabad",
      role: "Software Engineer",
      salary: 75000,
      isActive: false,
    },
    {
      id: 10,
      name: "Pooja Kumari",
      age: 24,
      email: "pooja@gmail.com",
      city: "Pune",
      role: "MERN Developer",
      salary: 55000,
      isActive: true,
    },
  ];

  res.status(201).json({
    message: "fetched data",

    success: true,
    data,
  });
});

export default app;
