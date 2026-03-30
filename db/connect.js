
const mongoose = require('mongoose')
const connection = process.env.CONNECTION_CODE

const connecting = async()=>{
    try {
        await mongoose.connect(connection)
        console.log('connected to the database successfully');
        
    } catch (error) {
        console.log(`this error was discovered while connecting to the database: ${error}`);
        process.exit(1)
    }
}

module.exports = connecting