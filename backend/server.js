const express = require('express');
const cors = require('cors');
const app = express();
const port = 7000;

app.use(express.json());
app.use(cors());

const foodRoutes = require('./Routes/foodRoutes');
const authRoutes = require('./Routes/authRoutes');

app.use('/api/food', foodRoutes);
app.use('/api/auth', authRoutes);

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});
