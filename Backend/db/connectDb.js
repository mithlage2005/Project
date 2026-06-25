const { default: mongoose } = require("mongoose");
async function connectDb(){
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log('connection sucessfull');
    }catch (error) {
        console.log(error);
    }
}
module.exports = connectDb