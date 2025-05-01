import express from 'express';
import cities_controller from '../controllers/cities_controller.js';

const router = express.Router();

/**
 * @swagger
 * /cities:
 *   get:
 *     summary: Returns a list of cities in a given state
 *     parameters:
 *       - in: query
 *         name: state_id
 *         schema:
 *           type: string
 *         required: true
 *         description: The state identifier (e.g., CA, NY, TX)
 *     responses:
 *       200:
 *         description: A list of cities in the specified state
 */
router.get('/', (req, res) => {
  res.send(cities_controller(req.query.state_id).toString());
});

export default router;