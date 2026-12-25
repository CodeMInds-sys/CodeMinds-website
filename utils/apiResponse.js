// الشكل الموحد لأي رد من الـ API.
// النجاح: { success: true,  message, data }
// الخطأ : { success: false, message, data: null }
// الراوتس الجديدة بتستخدم الدالتين دول. الراوتس القديمة لسه بترجع
// نفس الحقول اللي كانت بترجعها، فمفيش حاجة في الواجهة اتكسرت.

function ok(res, data = null, message = 'ok', status = 200) {
    return res.status(status).json({ success: true, message, data });
}

function fail(res, status = 400, message = 'حدث خطأ', data = null) {
    return res.status(status).json({ success: false, message, data });
}

module.exports = { ok, fail };
