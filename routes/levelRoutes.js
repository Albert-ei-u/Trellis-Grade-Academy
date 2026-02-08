const express = require('express');
const router = express.Router();
const levelController = require('../controllers/levelController');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { createLevelSchema, updateLevelSchema } = require('../validations/levelValidation');

/**
 * @swagger
 * /levels:
 *   get:
 *     summary: Get all levels
 *     tags: [Levels]
 *     responses:
 *       200:
 *         description: List of levels
 *   post:
 *     summary: Create a new level
 *     tags: [Levels]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Level created
 *       400:
 *         description: Validation error
 */
router.get('/', auth, levelController.getAllLevels);
router.post('/', auth, validate(createLevelSchema), levelController.createLevel);

/**
 * @swagger
 * /levels/{id}:
 *   get:
 *     summary: Get level by ID
 *     tags: [Levels]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Level details
 *       404:
 *         description: Level not found
 *   put:
 *     summary: Update level
 *     tags: [Levels]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Level updated
 *       404:
 *         description: Level not found
 *   delete:
 *     summary: Delete level
 *     tags: [Levels]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Level deleted
 *       404:
 *         description: Level not found
 */
router.get('/:id', auth, levelController.getLevelById);
router.put('/:id', auth, validate(updateLevelSchema), levelController.updateLevel);
router.delete('/:id', auth, levelController.deleteLevel);

module.exports = router;

