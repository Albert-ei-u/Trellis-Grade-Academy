const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { createTeacherSchema, updateTeacherSchema } = require('../validations/teacherValidation');

/**
 * @swagger
 * /teachers:
 *   get:
 *     summary: Get all teachers
 *     tags: [Teachers]
 *     responses:
 *       200:
 *         description: List of teachers
 *   post:
 *     summary: Create a new teacher
 *     tags: [Teachers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Teacher created
 *       400:
 *         description: Validation error
 */
router.get('/', auth, teacherController.getAllTeachers);
router.post('/', auth, validate(createTeacherSchema), teacherController.createTeacher);

/**
 * @swagger
 * /teachers/{id}:
 *   get:
 *     summary: Get teacher by ID
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Teacher details
 *       404:
 *         description: Teacher not found
 *   put:
 *     summary: Update teacher
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Teacher updated
 *       404:
 *         description: Teacher not found
 *   delete:
 *     summary: Delete teacher
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Teacher deleted
 *       404:
 *         description: Teacher not found
 */
router.get('/:id', auth, teacherController.getTeacherById);
router.put('/:id', auth, validate(updateTeacherSchema), teacherController.updateTeacher);
router.delete('/:id', auth, teacherController.deleteTeacher);

module.exports = router;

