# Xuất chi tiết đơn GIGA

View mới: `XuatChiTietDonGIGA.cshtml` (clone từ `XuatChiTietDonRetail.cshtml`),
chỉ lấy dữ liệu cho các khách hàng có `KH.truc_thuoc = 'GIGA'` và mã loại
hàng (nhóm hàng) thuộc các hãng của GIGA.

URL dự kiến:
`/Accounting/ExportPhieuXuatKho/XuatChiTietDonGIGA`

## Các thay đổi cần làm ở phía backend (không nằm trong repo này)

1. Controller `ExportPhieuXuatKhoController` (Area `Accounting`) cần thêm các action:
   - `XuatChiTietDonGIGA()` — trả về view `XuatChiTietDonGIGA.cshtml`.
   - `TimKhachHangTheoTrucThuoc(key, truc_thuoc, ma_cong_ty)` — tìm khách hàng,
     lọc `WHERE KH.truc_thuoc = @truc_thuoc` (truyền `'GIGA'`).
   - `TimNhomHangTheoTrucThuoc(key, truc_thuoc, ma_cong_ty)` — tìm nhóm hàng,
     lọc theo danh sách hãng của GIGA (join `NHOM_HANG` / `HANG_SAN_XUAT` với
     `truc_thuoc = 'GIGA'`).
   - `LayDuLieuChiTietDonGIGA(...)` — lấy dữ liệu chi tiết đơn cho khách hàng
     `truc_thuoc = 'GIGA'`.
   - `XuatExcelChiTietDonGIGA(...)` — xuất Excel chi tiết đơn cho khách hàng
     `truc_thuoc = 'GIGA'`.

   Logic về cơ bản giống các action của `XuatChiTietDonRetail`, chỉ khác ở
   điều kiện lọc khách hàng và nhóm hàng theo `truc_thuoc = 'GIGA'`.

2. Menu Kế toán: thêm mục
   `Kế toán → Xuất file → Phiếu xuất → Xuất chi tiết đơn GIGA`
   trỏ tới `/Accounting/ExportPhieuXuatKho/XuatChiTietDonGIGA`.

## File mới trong repo

- `Areas/Accounting/Views/ExportPhieuXuatKho/XuatChiTietDonGIGA.cshtml`
- `Content/self-writing/js/Controllers/BaoCao/DoanhSoGIGACtrl.js`
