const express = require('express')


const app = express()


app.use(express.json())

/* required all these routes here. */
const authRouter = require("./routes/auth.routes")

/* all these routes here */
app.use("/api/auth", authRouter)


module.exports = app