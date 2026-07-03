import * as Workout from '../models/workoutModel.js';
import errorHandling from '../middlewares/errorHandler.js';


// ─── Create Workout ───────────────────────────────────────────────
export const addWorkout = async (req, res) => {
  const { name, duration } = req.body;
  const userId = req.user?.id; // from auth middleware, not req.body

  if (!userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  if (!name || !duration) {
    return res.status(400).send({ error: "All fields are required" });
  }

  try {
    const workout = await Workout.create({
      userId,
      name,
      duration,
      status: 'Pending',
    });
    return res.status(201).json({ result: workout });
  } catch (error) {
    if (error.code === '23502') {
      return res.status(400).json({ error: "Missing required field" });
    }
    if (error.code === '23505') {
      return res.status(409).json({ error: "A workout with that name already exists" });
    }
    return res.status(500).json({ error: error.message });
  }
};

// ─── View Workout ───────────────────────────────────────────────
export const getMyWorkouts = async (req, res) => {
  try {
  	const workout = await Workout.findByUserId(req.user.id);
  	if (!workout) {
  		return res.status(404).json({ error: 'Workout not found' });
  	} return res.status(200).json(workout);
  } catch (error) {
  	if (error.code === '23502') {
  	      return res.status(400).json({ error: "Missing required field (check user_id)" });
  	    }
  	    if (error.code === '23505') {
  	      return res.status(409).json({ error: "A workout with that name already exists" });
  	    }
  	    if (error.code === '23503') {
  	      return res.status(400).json({ error: "Invalid user_id — user does not exist" });
  	    }
  	    return res.status(500).json({ error: error.message });
  }
};

// ─── Update Workout ───────────────────────────────────────────────

export const updateWorkout = async (req, res) => {
  const { workoutId } = req.params;
  const { name, duration, status } = req.body;

  try {
    const updated = await Workout.update(workoutId, { name, duration, status });
    if (!updated) {
      return res.status(404).json({ error: 'Workout not found' });
    }
    return res.status(200).json({ result: updated });
  } catch (error) {
    if (error.message === 'No valid fields provided to update') {
      return res.status(400).json({ error: error.message });
    }
    if (error.code === '23505') {
      return res.status(409).json({ error: 'A workout with that name already exists' });
    }
    return res.status(500).json({ error: error.message });
  }
};

// ─── Delete Workout ───────────────────────────────────────────────

export const deleteWorkout = async (req, res) => {
	try {
		const deleted = await Workout.deleteById(req.params.workoutId);
		if (!deleted) return res.status(400).json ({ message: 'Workout not found'});
		return res.status(200).json({ message: 'Workout deleted.'});
	} catch (error) {
		return res.status(500).json({ message: error.message});
	}

};

// ─── Complete Workout Status ───────────────────────────────────────────────

export const completeWorkoutStatus = async (req, res) => {
  const { workoutId } = req.params; // check this matches your route's :param name
  try {
    const updated = await Workout.completeWorkout(workoutId);
    if (!updated) {
      return res.status(404).json({ error: 'Workout not found' });
    }
    return res.status(200).json({ result: updated });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};