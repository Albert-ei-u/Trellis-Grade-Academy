const express = require('express');
const router = express.Router();
const schoolController = require('../controllers/schoolController');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const { createSchoolSchema, updateSchoolSchema } = require('../validations/schoolValidation');

/**
 * @swagger
 * /schools:
 *   get:
 *     summary: Get all schools
 *     tags: [Schools]
 *     responses:
 *       200:
 *         description: List of schools
 *   post:
 *     summary: Create a new school
 *     tags: [Schools]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               principalName:
 *                 type: string
 *               establishedYear:
 *                 type: integer
 *     responses:
 *       201:
 *         description: School created
 *       400:
 *         description: Validation error
 */
router.get('/', auth, schoolController.getAllSchools);
router.post('/', auth, validate(createSchoolSchema), schoolController.createSchool);

/**
 * @swagger
 * /schools/{id}:
 *   get:
 *     summary: Get school by ID
 *     tags: [Schools]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: School details
 *       404:
 *         description: School not found
 *   put:
 *     summary: Update school
 *     tags: [Schools]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               address: { type: string }
 *               phone: { type: string }
 *               email: { type: string }
 *               principalName: { type: string }
 *               establishedYear: { type: integer }
 *     responses:
 *       200:
 *         description: School updated
 *       404:
 *         description: School not found
 *   delete:
 *     summary: Delete school
 *     tags: [Schools]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: School deleted
 *       404:
 *         description: School not found
 */
router.get('/:id', auth, schoolController.getSchoolById);
router.put('/:id', auth, validate(updateSchoolSchema), schoolController.updateSchool);
router.delete('/:id', auth, schoolController.deleteSchool);

module.exports = router;

