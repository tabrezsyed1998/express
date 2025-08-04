import express from "express";
import { createWriteStream } from "fs";
// import { rm } from "fs";
import { readdir, rename, rm } from "fs/promises";

const app = express();

const PORT = 4000;

app.use(express.json());
// Enabling cors
app.use((req, res, next) => {
  // res.set('Access-Control-Allow-Origin', "*")
  // res.set('Access-Control-Allow-Methods', "*")
  res.set({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
  });
  next();
});

// serving files
// app.use((req, res, next) => {
//     if(req.query.action === "download"){
//         res.set("Content-Disposition", "attachment")
//     }
//     console.log(req.query)
//     const serveStatic  =  express.static("storage")
//     serveStatic(req, res, next)
// })

app.post('/:filename', (req, res) => {
    console.log(req.params.filename)
    const writeStram = createWriteStream(`./storage/${req.params.filename}`)
    req.pipe(writeStram)
    req.on('end', () => {
        res.json({message : "File Uploaded Successfully"})
    })
})

// Dynamic routing
app.get("/:filename", (req, res) => {
  //
  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }
  const { filename } = req.params;
  console.log(req.params);
  res.sendFile(`${import.meta.dirname}/storage/${filename}`);
  // res.end("Hello")
});

app.delete("/:filename", async (req, res) => {
  const { filename } = req.params;
  const filePath = `${import.meta.dirname}/storage/${filename}`;
  try {
    await rm(filePath);
    res.json({ message: "File Deleted successfully" });
  } catch (err) {
    res.status(404).json({ message: err });
  }
  // rm(filePath)
  // res.json({message: "File Delted"})
});

app.patch("/:filename", async (req, res) => {
  const { filename } = req.params;
  try {
    await rename(`./storage/${filename}`, `./storage/${req.body.newFileName}`);
    res.json({message: "File Renamed Successfully"})
  } catch (err) {
    res.status(404).json({ message: err });
  }
});

// Serding directory content
app.get("/", async (req, res) => {
  // res.json(["test.txt", "hello.png"])
  const fileList = await readdir("./storage");
  res.json(fileList);
});

app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
