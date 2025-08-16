import express from 'express';
import {PORT} from './src/config/port.config.ts'

const app = express()


app.get("/", (req, res) => {
    res.send("Hello from server")
})

app.listen(PORT, () => {
    console.log(`Server is listening on PORT: http://localhost:${PORT}`)
})