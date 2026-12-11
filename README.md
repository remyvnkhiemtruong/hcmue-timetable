# HCMUE Timetable Planner V2

Website tĩnh, không cần backend hoặc build.

## Triển khai GitHub Pages
1. Tạo repository public mới `hcmue-timetable`.
2. Tải toàn bộ nội dung thư mục này lên nhánh `main` (index.html và courses.json ở root).
3. Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save.
4. Mở URL được GitHub Pages hiển thị sau khi build thành công.

## Dữ liệu
`courses.json` giữ nguyên nội dung tệp người dùng cung cấp, mảng object với các khóa CurriculumID, ScheduleStudyUnitID, ScheduleStudyUnitName, Schedules, Credits, StudyUnitTypeName... Thay tệp này để cập nhật học phần, hoặc nạp tệp JSON/TXT ngay tại giao diện. Nếu đổi học kỳ cần cập nhật các tuần Online và khung giờ trong app.js.

VLE không xuất hiện trong lịch, không chiếm tiết, không tính điểm, không xuất CSV. Online vẫn chiếm tiết. Dữ liệu bị cắt hoặc thiếu được đánh dấu; mặc định cho phép xét nhưng ưu tiên dữ liệu đầy đủ. Quy tắc ghép LT–TH suy ra theo mã, không phải xác nhận của trường. Giới hạn 250.000 nút/5 giây. Không tự giả lập lịch nghỉ, thi, tiên quyết hoặc chỗ trống.

Lưu ý: GitHub Pages công khai dữ liệu (gồm tên giảng viên và lịch); chỉ đăng nếu được phép.

## Chạy tại máy
`python -m http.server 8000` trong thư mục này, mở http://localhost:8000. Hoặc mở index.html rồi nạp courses.json thủ công.
