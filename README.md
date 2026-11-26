# GetToken

Plugin Vencord để xem và sao chép token của tài khoản Discord đang đăng nhập bằng lệnh `/token`.

## Giao diện plugin

Trang thông tin dùng giao diện Vencord, có thẻ tác giả **dj**, avatar chữ **DJ** và nút mở mã nguồn trên GitHub.

![Bản xem trước thẻ tác giả](preview.jpg)

Ảnh xem trước dựng từ component giới thiệu, với khung Vencord minh họa.

Token được ẩn khi mở hộp thoại. Nút **Hiện token** và **Sao chép token** thao tác với phiên đăng nhập hiện tại. Token cho phép truy cập tài khoản của bạn.

## Cài đặt

Cần một bản Vencord được build từ mã nguồn. Trong thư mục mã nguồn Vencord, chạy

```sh
git clone https://github.com/Nhqdung/getToken.git src/userplugins/getToken
pnpm build --dev
```

Khởi động lại Discord, vào **Settings → Vencord → Plugins**, bật **GetToken** và mở trang thông tin plugin.

Nhập `/token` trong Discord để mở hộp thoại. Thao tác sao chép dùng clipboard của máy.

Nếu mã nguồn Vencord đã có `src/plugins/getToken`, hãy chọn một vị trí cài plugin để Vencord nhận một bản GetToken.

## Tác giả

**dj** — [Nhqdung trên GitHub](https://github.com/Nhqdung).

Metadata Discord ID hiện là `0n`, nên mục Authors mặc định của Vencord dùng avatar mặc định. Thẻ giới thiệu riêng hiển thị chữ DJ. Để gắn hồ sơ Discord của tác giả, cập nhật `AUTHOR.id` trong `index.tsx` bằng Discord User ID của tác giả.

## Giấy phép

GPL-3.0-or-later. Xem [LICENSE](LICENSE).
