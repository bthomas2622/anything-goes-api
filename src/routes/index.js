import express from 'express';
import powRouter from './pow.js';
import citiesRouter from './cities.js';

const router = express.Router();

// Register all routes
router.use('/pow', powRouter);
router.use('/cities', citiesRouter);

export default router;