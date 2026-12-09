import express from "express";
const app = express();


app.use(express.json())


app.get("/", (req, res) => {

    const data = [
        { name: "mantu kumar" },
        { name: "vishal kumar" },
        { name: "kumar kumar" },
    ]


    res.status(201).json({
        data
    })

});


app.get("/health", (req, res) => {
    const health = "health is ok"

    res.status(201).json({
        health
    })
})



export default app;
