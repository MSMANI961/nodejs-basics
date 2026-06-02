const studentService = require('../services/studentService');

const getAllStudents = async (req, res, next) => {
    try {
        const students = await studentService.getAllStudents();

        res.status(200).json({
            success: true,
            data: students
        });

    } catch (error) {
        next(error);
    }
};

const getStudentById = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);

        const student = await studentService.getStudentById(id);

        if (!student) {
            const error = new Error('Student Not Found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        next(error);
    }
};

const createStudent = async (req, res, next) => {
    try {

        const { name, email, course } = req.body;

        if (!name || !email || !course) {
            const error = new Error(
                'Name, Email and Course are required'
            );

            error.statusCode = 400;

            throw error;
        }

        const existingStudent =
            await studentService.findByEmail(email);

        if (existingStudent) {
            const error = new Error(
                'Email already exists'
            );

            error.statusCode = 409;

            throw error;
        }

        const student =
            await studentService.createStudent(req.body);

        res.status(201).json({
            success: true,
            message: 'Student Created Successfully',
            data: student
        });

    } catch (error) {
        next(error);
    }
};

const updateStudent = async (req, res, next) => {
    try {

        const id = parseInt(req.params.id);

        const existingStudent =
            await studentService.getStudentById(id);

        if (!existingStudent) {
            const error = new Error(
                'Student Not Found'
            );

            error.statusCode = 404;

            throw error;
        }

        const updatedStudent =
            await studentService.updateStudent(
                id,
                req.body
            );

        res.status(200).json({
            success: true,
            message: 'Student Updated Successfully',
            data: updatedStudent
        });

    } catch (error) {
        next(error);
    }
};

const deleteStudent = async (req, res, next) => {
    try {

        const id = parseInt(req.params.id);

        const existingStudent =
            await studentService.getStudentById(id);

        if (!existingStudent) {
            const error = new Error(
                'Student Not Found'
            );

            error.statusCode = 404;

            throw error;
        }

        await studentService.deleteStudent(id);

        res.status(200).json({
            success: true,
            message: 'Student Deleted Successfully'
        });

    } catch (error) {
        next(error);
    }
};
const uploadStudentPhoto =
async (req, res, next) => {

    try {

        res.status(200).json({
            success: true,
            message: 'File Uploaded Successfully',
            file: req.file.filename
        });

    } catch (error) {

        next(error);

    }
};
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,uploadStudentPhoto
    
};