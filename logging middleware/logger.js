const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzb2hhc3JpbmFuZGhAZ21haWwuY29tIiwiZXhwIjoxNzc4MDYxMTMyLCJpYXQiOjE3NzgwNjAyMzIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI2NmQ0Y2YxOC1jY2Q2LTQ5Y2UtOWY5OC02ZWE1NTA2YjFlNmYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzb2hhbiIsInN1YiI6IjBkZGY5MmRiLWY5NDAtNDAxMC1iNGUwLWI1NGNhNmEwMzgyYSJ9LCJlbWFpbCI6InNvaGFzcmluYW5kaEBnbWFpbC5jb20iLCJuYW1lIjoic29oYW4iLCJyb2xsTm8iOiJhdi5lbi51NGNjZTIzMDU1IiwiYWNjZXNzQ29kZSI6IlBUQk1tUSIsImNsaWVudElEIjoiMGRkZjkyZGItZjk0MC00MDEwLWI0ZTAtYjU0Y2E2YTAzODJhIiwiY2xpZW50U2VjcmV0IjoiTUF2c0RrTXlYVGRwZUdGVyJ9.93XjklvFFcFi8edFGy4Kgsm8cMwy6Fa7V1grndWCErs";
async function Log(stack, level, packageName, message) {

    try {

        const response = await axios.post(
            "http://20.207.122.201/evaluation-service/logs",
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Log Created:", response.data);

    } catch (error) {

        console.log("Logging Failed");

        if (error.response) {
            console.log(error.response.data);
        }
    }
}

module.exports = Log;