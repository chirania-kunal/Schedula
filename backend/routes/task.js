const express = require('express');
const router = express.Router();

const {createTask,getTasks,getTask,updateTask, deleteTask,startTask,stopTask} =require("../controllers/task");



const { auth } = require("../middlewares/auth"); // Authentication middleware


router.post('/createTask',auth,createTask);
router.get('/getTasks',auth,getTasks);
router.get('/getTask/:id',auth,getTask);
router.put('/updateTask/:id',auth,updateTask);
router.post('/deleteTask/:id',auth,deleteTask);
// router.put('/startTask/:id/start',auth,startTask);
// router.put('/stopTask/:id/stop',auth,stopTask);

module.exports = router;