const express = require('express');

const app = express();

require('dotenv').config();

app.use(express.json());

const studentRoutes =
require('./routes/studentRoutes');

app.use('/students', studentRoutes);

const errorHandler =
require('./middleware/errorHandler');

app.use(errorHandler);

app.listen(process.env.PORT, () => {

    console.log(
        `Server running on ${process.env.PORT}`
    );
const authRoutes =
require('./routes/authRoutes');

app.use('/auth', authRoutes);

app.use('/students', studentRoutes);

const path = require('path');

app.use(
    '/uploads',
    express.static(
        path.join(__dirname, 'uploads')
    )
);
});