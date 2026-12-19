const express = require('express');
const router = express.Router();
const instructorController  = require('../controllers/instructorController');
const { upload } = require('../utils/fileUpload');
const { auth } = require('../middlewares/jwt');
const uploadFileToGoogleDrive = require('../utils/googleDrive');
const megaMiddleware = require('../utils/mega');
const uploadFile = upload(['application/pdf','image/jpeg', 'image/png', 'image/jpg']);
const checkRole = require('../middlewares/checkRole');
const Logger = require('../utils/logger');

router.use(auth);

router.route('/:status')
    .get(instructorController.getInstructors); 
    
    
router.route('/create')
    .post( uploadFile.single('cv'), instructorController.createInstructor);



router.route('/instructor/:id')
    .get(instructorController.getInstructor)
    .put(checkRole(['manager']), instructorController.updateInstructor)
    .delete(checkRole(['manager']), instructorController.deleteInstructor)
    .patch(checkRole(['manager']),instructorController.acceptORrejectInstructor);
//auth,checkRole(['manager']),
module.exports = router;




