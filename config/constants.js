// Application Constants

// User Roles
const ROLES = {
  ADMIN: 'quantrivien',
  USER: 'nguoidung',
};

// Location Types
const LOCATION_TYPES = {
  STATION: 'tramsac',           // Trạm sạch
  REPAIR_CENTER: 'ttsc',         // Trung tâm sơ cứu
  PARKING_LOT: 'baidoxe',        // Bãi độ xe
  INSPECTION_CENTER: 'ttdk',     // Trung tâm đăng kiểm
};

// HTTP Status Codes
const STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
};

// Error Messages
const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Tên đăng nhập hoặc mật khẩu sai',
  USER_NOT_FOUND: 'Người dùng không tồn tại',
  UNAUTHORIZED: 'Bạn không được phép truy cập',
  FORBIDDEN: 'Bạn không có quyền thực hiện hành động này',
  DATABASE_ERROR: 'Lỗi cơ sở dữ liệu',
  VALIDATION_ERROR: 'Dữ liệu không hợp lệ',
};

// Success Messages
const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Đăng nhập thành công',
  REGISTRATION_SUCCESS: 'Đăng ký thành công',
  CREATED: 'Tạo mới thành công',
  UPDATED: 'Cập nhật thành công',
  DELETED: 'Xóa thành công',
  LOGOUT_SUCCESS: 'Đăng xuất thành công',
};

module.exports = {
  ROLES,
  LOCATION_TYPES,
  STATUS_CODES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
};
