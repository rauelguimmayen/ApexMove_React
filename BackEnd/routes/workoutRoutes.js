import express from "express";
import {
	addWorkout,
	getMyWorkouts,
	updateWorkout,
	deleteWorkout,
	completeWorkoutStatus
} from "../controller/workoutController.js";
import authenticate from '../middlewares/auth.js';

const router = express.Router();

router.post("/addWorkout", authenticate, addWorkout);

router.get('/getMyWorkouts', authenticate, getMyWorkouts);

router.put("/updateWorkout/:workoutId", authenticate, updateWorkout);

router.delete("/deleteWorkout/:workoutId", authenticate, deleteWorkout);

router.patch("/completeWorkoutStatus/:workoutId", authenticate, completeWorkoutStatus);

export default router;