const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const authService =
require('../services/authService');

const register = async (
    req,
    res,
    next
) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;

        const existingUser =
        await authService.findUserByEmail(
            email
        );

        if(existingUser){

            const error =
            new Error(
                'Email already exists'
            );

            error.statusCode = 409;

            throw error;
        }

        const hashedPassword =
        await bcrypt.hash(password,10);

        const user =
        await authService.createUser(
            name,
            email,
            hashedPassword
        );

        res.status(201).json({
            success:true,
            message:'User Registered',
            data:user
        });

    } catch(error){

        next(error);

    }
};

const login = async (
    req,
    res,
    next
) => {

    try {

        const {
            email,
            password
        } = req.body;

        const user =
        await authService.findUserByEmail(
            email
        );

        if(!user){

            const error =
            new Error(
                'Invalid Credentials'
            );

            error.statusCode = 401;

            throw error;
        }

        const isMatch =
        await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){

            const error =
            new Error(
                'Invalid Credentials'
            );

            error.statusCode = 401;

            throw error;
        }

        const token =
        jwt.sign(
{
   id:user.id,
   email:user.email,
   role:user.role
},
process.env.JWT_SECRET,
{
   expiresIn:'1d'
}
)

        res.status(200).json({
            success:true,
            token
        });

    } catch(error){

        next(error);

    }
};

module.exports = {
    register,
    login
};