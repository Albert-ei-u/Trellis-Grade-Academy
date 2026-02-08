const express = require('express');
const router = express.Router();
const classController = require('../controllers/classController');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { createClassSchema, updateClassSchema } = require('../validations/classValidation');

/**
 * @swagger
 * /classes:
 *   get:
 *     summary: Get all classes
 *     tags: [Classes]
 *     responses:
 *       200:
 *         description: List of classes
 *   post:
 *     summary: Create a new class
 *     tags: [Classes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - level
 *               - school
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Senior 1 A"
 *               level:
 *                 type: string
 *                 example: "Senior 1"
 *               school:
 *               classTeacher:
 *                 type: string
 *                 example: "Mr. James"
 *               capacity:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 200
 *                 example: 45
 *     responses:
 *       201:
 *         description: Class created successfully
 *       400:
 *         description: Validation error
 */

router.get('/', auth, classController.getAllClasses);
router.post('/', auth, validate(createClassSchema), classController.createClass);

/**
 * @swagger
 * /classes/{id}:
 *   put:
 *     summary: Update an existing class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The 24-character Class ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               classTeacher:
 *                 type: string
 *                 description: ObjectID of the new Teacher
 *               capacity:
 *                 type: number
 *     responses:
 *       200:
 *         description: Class updated successfully
 *       404:
 *         description: Class not found
 * 
 *   delete:
 *     summary: Remove a class
 *     tags: [Classes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The 24-character Class ID
 *     responses:
 *       200:
 *         description: Class deleted successfully
 *       404:
 *         description: Class not found
 */

router.get('/:id', auth, classController.getClassById);
router.put('/:id', auth, validate(updateClassSchema), classController.updateClass);
router.delete('/:id', auth, classController.deleteClass);

module.exports = router;

