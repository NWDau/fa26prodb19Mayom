
const mongoose = require("mongoose");

var juiceSchema = new mongoose.Schema({
    flavor: String,
    volume: {
        type: Number,
        min: 100,
        max: 2000
    },    
    sugarContent: {
        type: Number,
        min: 0, 
        max: 100
    },
    brand: String
});


module.exports = mongoose.model("Juice", juiceSchema);

