require('dotenv').config()
const express = require('express');
const app = express()
const port =process.env.PORT || 3000
const allTasks = require('./routes/index');
const connecting = require('./db/connect');
const notFound = require('./middleware/not-found');
const errorHandle = require('./middleware/error');

app.use(express.static('./public'))

//parse incoming form data
app.use(express.urlencoded({ extended: false }));

//parse json data

app.use(express.json());

app.use('/api/tasks', allTasks)
app.use(notFound)

//working with error handling middleware

app.use(errorHandle)

const start = async()=>{
    try {
        await connecting()
        app.listen(port,()=>{
            console.log(`server is listening on port ${port}...`);
        })
        
    } catch (error) {
        console.log(`this error was discovered while starting the server: ${error}`);
       process.exit(1)
    }
}

start()
