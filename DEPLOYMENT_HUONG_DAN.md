# Hướng dẫn Xuất bản Ứng dụng

Tài liệu này hướng dẫn bạn cách đưa ứng dụng **Speaking Buddy EN23** lên môi trường thực tế.

## Bước 1: Đưa lên GitHub
1. Sử dụng tính năng **Export to GitHub** có sẵn trong menu ứng dụng của Google AI Studio.
2. Kết nối tài khoản GitHub và tạo một repository mới (ví dụ: `my-speaking-app`).

## Bước 2: Triển khai lên Vercel
1. Đăng nhập vào [Vercel](https://vercel.com) bằng GitHub.
2. Nhấn **Add New Project** và chọn repository bạn vừa xuất.
3. **Cấu hình Biến môi trường (CỰC KỲ QUAN TRỌNG):**
   - Trong giao diện cấu hình, mở mục **Environment Variables**.
   - Thêm một biến mới: 
     - **Key**: `VITE_GEMINI_API_KEY` (Nên dùng tiền tố VITE_ để Vite nhận diện tốt nhất)
     - **Value**: (Dán mã API Key của bạn).
4. Nhấn **Deploy**.

## Bước 3: Cập nhật ứng dụng
Mỗi khi bạn thay đổi code và push lên GitHub, Vercel sẽ tự động cập nhật phiên bản mới nhất cho bạn.

---
*Lưu ý: Nếu bạn gặp lỗi "Process is not defined", hãy đảm bảo bạn đã cấu hình đúng biến môi trường trong Vercel Setting.*
