const express = require('express');
const router = express.Router();
const foodController = require('../Controller/foodController');
const authMiddleware = require('../Middleware/authMiddleware'); // ADD THIS


router.use(authMiddleware); // ADD THIS

router.post('/reg', foodController.regFood);
router.get('/getall', foodController.getAllFood);
router.get('/getbyid/:id', foodController.getFoodById);
router.delete('/delete/:id', foodController.deleteFood);
router.put('/update/:id', foodController.updateFood);


module.exports = router;
