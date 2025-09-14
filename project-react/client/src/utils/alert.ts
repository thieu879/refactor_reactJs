import Swal from 'sweetalert2';

// Alert utilities for consistent user feedback
export const showAlert = {
  success: (message: string, title = 'Thành công!') => {
    return Swal.fire({
      icon: 'success',
      title,
      text: message,
    });
  },

  error: (message: string, title = 'Ôi Không...') => {
    return Swal.fire({
      icon: 'error',
      title,
      text: message,
    });
  },

  warning: (message: string, title = 'Cảnh báo') => {
    return Swal.fire({
      icon: 'warning',
      title,
      text: message,
    });
  },

  confirm: (message: string, title = 'Xác nhận') => {
    return Swal.fire({
      title,
      text: message,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Đồng ý',
      cancelButtonText: 'Hủy bỏ',
    });
  },
};
