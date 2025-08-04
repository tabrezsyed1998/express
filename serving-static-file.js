import express from "express"
import {open} from 'fs/promises'

const app = express()

const port = 4000

app.use(express.static("public"));


app.get('/', (req, res) => {
    res.end("Hello World")
})

app.get('/test', async (req, res) => {
    // const fileHandle = await open('ProfileVideoDemo.mp4');
    // const readStream = fileHandle.createReadStream();
    // const stats = await fileHandle.stat();
    // res.setHeader("Constent-Length", stats.size);
    // res.setHeader("Constent-Type", "video/mp4");
    // res.setHeader("Accept-Ranges", "bytes");
    // readStream.pipe(res);

    //import.meta.dirname gives current directory
    res.sendFile(`${import.meta.dirname}/ProfileVideoDemo.mp4`)
})



app.listen(port, () =>(
    console.log(`App is listning to port ${port}`)
))