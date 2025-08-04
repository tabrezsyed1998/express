import express from "express";

const app = express();
const port  = 4000

// app.use((req, res, next) => {
//     // res.end("GLobal middleware")
//     // console.log(req.headers)
//     // console.log(req.url)
//     req.on("data", (chunk) => {
//         const rqBody = JSON.parse(chunk.toString())
//         // console.log(rqBody)
//         req.reqBody = rqBody;
//         next()
//     })
    
// })
app.use(express.json())


app.get('/', (req, res) => {
    res.end("Home world")
})
app.get('/login', (req, res) => {
    res.end("login  world") 
})

app.post('/user', (req, res) => {
    console.log(req.body)
    res.end("user post")
})



app.listen(port, () => {
    console.log(`App is listening to port ${port}`)
})

