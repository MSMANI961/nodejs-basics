const { body } =
require('express-validator');

const createStudentValidation = [

    body('name')
        .notEmpty()
        .withMessage(
            'Name is required'
        ),

    body('email')
        .isEmail()
        .withMessage(
            'Valid email is required'
        ),

    body('course')
        .notEmpty()
        .withMessage(
            'Course is required'
        )

];

module.exports = {
    createStudentValidation
};