app.controller('DoanhSoGIGACtrl', function ($scope, $http, $location, $window, $timeout) {

    $scope.makhachhang = "";
    $scope.tenkhachhang = "";
    $scope.manhomhang = "";
    $scope.listkhachhang = [];
    $scope.listmanhomhang = [];
    $scope.showtable_NCC = false;
    $scope.showtable_NH = false;
    $scope.loading = true;
    $scope.tungay = "";
    $scope.denngay = "";

    var TRUC_THUOC = "GIGA";

    // Tìm khách hàng (lọc theo truc_thuoc = GIGA)
    $scope.Timkhachhang = function (key) {
        var macongty = $("#macongty").val();
        $http({
            method: 'GET',
            url: '/Accounting/ExportPhieuXuatKho/TimKhachHangTheoTrucThuoc',
            params: {
                key: key || "",
                truc_thuoc: TRUC_THUOC,
                ma_cong_ty: macongty
            }
        }).then(function (response) {
            $scope.listkhachhang = response.data || [];
        }, function () {
            $scope.listkhachhang = [];
        });
    };

    $scope.selectKH = function (item) {
        if (!item) return;
        $scope.makhachhang = item.MA_KHACH_HANG;
        $scope.tenkhachhang = item.TEN_CONG_TY;
        $scope.showtable_NCC = false;
    };

    // Tìm mã loại hàng (lọc theo các hãng của GIGA)
    $scope.TimManhomhang = function (key) {
        var macongty = $("#macongty").val();
        $http({
            method: 'GET',
            url: '/Accounting/ExportPhieuXuatKho/TimNhomHangTheoTrucThuoc',
            params: {
                key: key || "",
                truc_thuoc: TRUC_THUOC,
                ma_cong_ty: macongty
            }
        }).then(function (response) {
            $scope.listmanhomhang = response.data || [];
        }, function () {
            $scope.listmanhomhang = [];
        });
    };

    $scope.selectMaNH = function (item) {
        if (!item) return;
        $scope.manhomhang = item.MA_NHOM_HANG;
        $scope.showtable_NH = false;
    };

    $scope.Laydulieu = function () {
        if (!$scope.tungay || !$scope.denngay) {
            alert("Vui lòng chọn Từ ngày và Đến ngày.");
            return;
        }
        $scope.loading = true;
        var macongty = $("#macongty").val();
        $http({
            method: 'GET',
            url: '/Accounting/ExportPhieuXuatKho/LayDuLieuChiTietDonGIGA',
            params: {
                ma_khach_hang: $scope.makhachhang || "",
                ma_nhom_hang: $scope.manhomhang || "",
                tu_ngay: $scope.tungay,
                den_ngay: $scope.denngay,
                truc_thuoc: TRUC_THUOC,
                ma_cong_ty: macongty
            }
        }).then(function (response) {
            $scope.data = response.data || [];
            $scope.loading = false;
        }, function () {
            $scope.loading = false;
            alert("Có lỗi khi lấy dữ liệu.");
        });
    };

    $scope.XuatExcel = function () {
        if (!$scope.tungay || !$scope.denngay) {
            alert("Vui lòng chọn Từ ngày và Đến ngày.");
            return;
        }
        var macongty = $("#macongty").val();
        var url = '/Accounting/ExportPhieuXuatKho/XuatExcelChiTietDonGIGA'
            + '?ma_khach_hang=' + encodeURIComponent($scope.makhachhang || "")
            + '&ma_nhom_hang=' + encodeURIComponent($scope.manhomhang || "")
            + '&tu_ngay=' + encodeURIComponent($scope.tungay)
            + '&den_ngay=' + encodeURIComponent($scope.denngay)
            + '&truc_thuoc=' + encodeURIComponent(TRUC_THUOC)
            + '&ma_cong_ty=' + encodeURIComponent(macongty);
        $window.location.href = url;
    };
});
