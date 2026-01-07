const express = require("express");
const {connection} = require("./db")
const multer = require("multer");
const { home, handleSubmit } = require("./controller");

let app = express();
let port = 9000;
app.set("view engine", "ejs");
app.use(express.urlencoded())

const storage = multer.diskStorage({
    destination:(req, file, cb)=>{
        cb(null, 'uploads/')
    } ,
    filename: (req,file,cb)=>{
        cb(null, file.originalname)
    }
})

const imageUpload = multer({storage:storage}).single('image');

app.get("/", home);
app.post("/",imageUpload ,handleSubmit)

app.listen(port, ()=>{
    console.log("server started");
    console.log(`http://localhost:${port}`);
    connection();
})

