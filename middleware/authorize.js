function isAdmin(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.redirect('/dangnhap');
  }
  if (req.session.user.role !== 'quantrivien') {
    return res.status(403).render('loi', {
      message: 'Bạn không có quyền truy cập trang này',
      error: { status: 403, stack: 'Trang này chỉ dành cho quản trị viên' }
    });
  }
  next();
}

module.exports = { isAdmin };
