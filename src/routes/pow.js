import express from 'express';
import pow_controller from '../controllers/pow_controller.js';

const router = express.Router();

/**
 * @swagger
 * /pow:
 *   get:
 *     summary: Raises one number to the power of another
 *     parameters:
 *       - in: query
 *         name: a
 *         schema:
 *           type: number
 *         required: true
 *         description: The base number
 *       - in: query
 *         name: b
 *         schema:
 *           type: number
 *         required: true
 *         description: The exponent
 *     responses:
 *       200:
 *         description: Result of a raised to the power of b
 */
router.get('/', (req, res) => {
  res.send(pow_controller(req.query.a, req.query.b).toString());
});

export default router;