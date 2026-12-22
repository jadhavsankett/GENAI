const express = require('express')
const cookieParser = require("cookie-parser")

const app = express()


app.use(express.json())
app.use(cookieParser())

/* required all these routes here. */
const authRouter = require("./routes/auth.routes")

/* all these routes here */
app.use("/api/auth", authRouter)


module.exports = app