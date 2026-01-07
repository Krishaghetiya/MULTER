let mongoose = require("mongoose");

let connection = async() => {
    let res = await mongoose.connect("mongodb+srv://KrishaGhetiya:krisha123@test.liwupnw.mongodb.net/?appName=Test");

    console.log("database connected");
}

module.exports = {connection};