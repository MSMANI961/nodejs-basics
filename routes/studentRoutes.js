const express = require('express');

const router = express.Router();

const studentController =
require('../controllers/studentController');

const authMiddleware =
require('../middleware/authMiddleware');

const authorize =
require('../middleware/roleMiddleware');


// All routes require login
router.use(authMiddleware);


// USER + ADMIN

router.get(
    '/',
    authorize('USER', 'ADMIN'),
    studentController.getAllStudents
);

router.get(
    '/:id',
    authorize('USER', 'ADMIN'),
    studentController.getStudentById
);


// ADMIN ONLY

router.post(
    '/',
    authorize('ADMIN'),
    studentController.createStudent
);

router.put(
    '/:id',
    authorize('ADMIN'),
    studentController.updateStudent
);

router.delete(
    '/:id',
    authorize('ADMIN'),
    studentController.deleteStudent
);

const upload =
require('../middleware/uploadMiddleware');
router.post(
    '/upload',
    authMiddleware,
    upload.single('photo'),
    studentController.uploadStudentPhoto
);

router.post(
    '/upload',
    authMiddleware,
    upload.single('photo'),
    studentController.uploadStudentPhoto
);
module.exports = router;