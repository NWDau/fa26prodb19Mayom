
const mongoose = require("mongoose");

var juiceSchema = new mongoose.Schema({
    flavor: String,
    volume: {
        type: Number,
        min: 100,
        max: 2000
    },    
    sugarContent: Number,
    brand: String
});


module.exports = mongoose.model("Juice", juiceSchema);

