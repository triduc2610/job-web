Mẫu dự án: Cổng tuyển dụng IT (mô phỏng của itviec.com)
Thành phần:
- index.html        : Trang chủ (logo, banner, menu, việc làm mới nhất)
- it.html           : Trang chuyên mục IT (liệt kê ít nhất 5 việc làm mới)
- job.html          : Trang chi tiết việc làm (?id=1..n)
- css/style.css     : Styles cho giao diện (responsive)
- js/main.js        : Dữ liệu mẫu và script render client-side

Hướng dẫn:
1. Giải nén file ZIP.
2. Mở file index.html trong trình duyệt (hoặc chạy bằng Live Server).
3. Nhấn vào các liên kết để chuyển giữa trang, hoặc mở job.html?id=2 để xem chi tiết công việc.

Ghi chú:
- Mọi hình ảnh (logo, banner) là ô trống màu xám theo yêu cầu.
- Dữ liệu việc làm được lưu tạm trong js/main.js (mảng jobs). Bạn có thể thay bằng fetch tới API.
