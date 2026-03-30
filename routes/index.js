var express = require('express');
var router = express.Router();
const asyncWrapper = require('../middleware/asyncWrapper');    
const { getAllTasks , postNewTask, gettask, deletetask ,updatetask } = require('../controller/task')

/* GET home page. */

router.route("/").get( getAllTasks).post(postNewTask);
router.route('/:id').get(asyncWrapper(gettask)).delete(deletetask).put(updatetask)

module.exports = router;
