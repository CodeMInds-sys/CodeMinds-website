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

// القايمة كلها. الواجهة بتنده GET /api/instructor ومكانش موجود خالص.
// من غير status بيرجع كل المحاضرين اللي ليهم بروفايل.
router.get("/", instructorController.getInstructors);

// تحديث حالة محاضر (قبول/رفض). الواجهة بتنده
// PATCH /api/instructors/:id/status، والراوت القديم
// PATCH /api/instructors/instructor/:id شغال زي ما هو.
router.patch("/:id/status", checkRole("manager"), instructorController.acceptORrejectInstructor);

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




