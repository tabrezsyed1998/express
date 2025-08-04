import express from "express";

const app = express();
const port  = 4000


app.use(express.json())

app.use('/admin', (req, res, next) => {
    console.log(req.url)
    console.log(req.originalUrl)
    if(req.body.password === 'secret'){
        next()
    }else{
         res.end("Invalid crednetials")
    }
})

app.post("/admin", (req, res) => {
    res.end("Hellow Admin")
})









app.listen(port, () => {
    console.log(`App is listening to port ${port}`)
})

