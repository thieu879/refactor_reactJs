// Form options and constants
export const ROLE_OPTIONS = [
  { value: 'user', label: 'Người Dùng' },
  { value: 'admin', label: 'Quản Trị Viên' },
] as const;

export const FORM_LABELS = {
  EMAIL: 'Email',
  PASSWORD: 'Mật Khẩu',
  CONFIRM_PASSWORD: 'Nhập Lại Mật Khẩu',
  NAME: 'Tên đăng nhập',
  PHONE: 'Số điện thoại',
  ROLE: 'Vai Trò',
  TERMS: 'Đồng ý với điều khoản',
} as const;

export const FORM_MESSAGES = {
  LOGIN_SUCCESS: 'Đăng nhập thành công!',
  LOGIN_ERROR: 'Email hoặc mật khẩu không hợp lệ',
  LOGIN_FAILED: 'Đăng nhập thất bại. Vui lòng thử lại.',
  REGISTER_SUCCESS: 'Đăng ký thành công!',
  REGISTER_FAILED: 'Đăng ký thất bại. Vui lòng thử lại.',
  EMAIL_EXISTS: 'Email đã tồn tại. Vui lòng sử dụng email khác.',
  PASSWORD_MISMATCH: 'Mật khẩu không khớp. Vui lòng kiểm tra lại.',
  INVALID_EMAIL: 'Email không hợp lệ.',
  INVALID_PHONE: 'Số điện thoại không hợp lệ.',
  TERMS_REQUIRED: 'Bạn phải đồng ý với điều khoản trước khi đăng ký.',
} as const;
