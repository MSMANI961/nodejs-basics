const pool = require('../db/db');

const getAllStudents = async () => {

    const result = await pool.query(
        'SELECT * FROM students ORDER BY id'
    );

    return result.rows;
};

const getStudentById = async (id) => {

    const result = await pool.query(
        'SELECT * FROM students WHERE id = $1',
        [id]
    );

    return result.rows[0];
};

const findByEmail = async (email) => {

    const result = await pool.query(
        'SELECT * FROM students WHERE email = $1',
        [email]
    );

    return result.rows[0];
};

const createStudent = async (student) => {

    const { name, email, course, city } = student;

    const result = await pool.query(
        `INSERT INTO students
        (name, email, course, city)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [name, email, course, city]
    );

    return result.rows[0];
};
const updateStudent = async (id, student) => {

    const { name, email, course, city } = student;

    const result = await pool.query(
        `UPDATE students
         SET name = $1,
             email = $2,
             course = $3,
             city = $4
         WHERE id = $5
         RETURNING *`,
        [name, email, course, city, id]
    );

    return result.rows[0];
};
const deleteStudent = async (id) => {

    const result = await pool.query(
        `DELETE FROM students
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0];
};

module.exports = {
    getAllStudents,
    getStudentById,
    findByEmail,
    createStudent,
    updateStudent,
    deleteStudent
};