import express from "express";
const app = express();


app.use(express.json())


app.get("/", (req, res) => {

    const data = [
        { name: "mantu kumar" },
        { name: "vishal kumar" },
    ]


    res.status(201).json({
        data
    })

})



export default app;
