const mongoose = require('mongoose');

const Taskschema = new mongoose.Schema({
    task: {
        type: String,
        required: [true, 'Please provide a task name'],
        trim: true,
         maxlength: [20, 'Task name cannot be more than 20 characters'] 
    },
    description: {
        type: String,   
        required: [true, 'Please provide a task description']
    },
}, { timestamps: true })

module.exports = mongoose.model('Task', Taskschema)
