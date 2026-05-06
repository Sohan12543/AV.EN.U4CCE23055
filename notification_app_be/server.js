const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzb2hhc3JpbmFuZGhAZ21haWwuY29tIiwiZXhwIjoxNzc4MDYxMTMyLCJpYXQiOjE3NzgwNjAyMzIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI2NmQ0Y2YxOC1jY2Q2LTQ5Y2UtOWY5OC02ZWE1NTA2YjFlNmYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzb2hhbiIsInN1YiI6IjBkZGY5MmRiLWY5NDAtNDAxMC1iNGUwLWI1NGNhNmEwMzgyYSJ9LCJlbWFpbCI6InNvaGFzcmluYW5kaEBnbWFpbC5jb20iLCJuYW1lIjoic29oYW4iLCJyb2xsTm8iOiJhdi5lbi51NGNjZTIzMDU1IiwiYWNjZXNzQ29kZSI6IlBUQk1tUSIsImNsaWVudElEIjoiMGRkZjkyZGItZjk0MC00MDEwLWI0ZTAtYjU0Y2E2YTAzODJhIiwiY2xpZW50U2VjcmV0IjoiTUF2c0RrTXlYVGRwZUdGVyJ9.93XjklvFFcFi8edFGy4Kgsm8cMwy6Fa7V1grndWCErs";

app.get("/notifications", async (req, res) => {

    try {

        const response = await axios.get(
            "http://20.207.122.201/evaluation-service/notifications",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch notifications"
        });
    }
});

app.listen(5000, () => {
    console.log("Backend running on port 5000");
});