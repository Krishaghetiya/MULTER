let home = (req,res)=>{
  res.render("form");
}

let handleSubmit = (req,res) =>{
  console.log(req.body);
  console.log(req.file);
  res.redirect("/")
}

module.exports = {home, handleSubmit}