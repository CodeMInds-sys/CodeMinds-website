const express = require('express');
const router = express.Router();
const packageController = require('../controllers/packageController');
const { auth } = require('../middlewares/jwt');
const checkRole = require('../middlewares/checkRole');
router.use(auth);
router
    .route('/')
    .get(packageController.getPackages)
    .post( checkRole('manager', 'admin'), packageController.createPackage);

router
    .route('/:id')
    .get(packageController.getPackage)
    .put( checkRole('manager', 'admin'), packageController.updatePackage)
    .delete( checkRole('manager', 'admin'), packageController.deletePackage);

module.exports = router;