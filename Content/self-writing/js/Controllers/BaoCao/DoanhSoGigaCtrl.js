app.controller("DoanhSoGigaCtrl", function ($scope, $http, $window, $timeout) {
    $scope.loading = true;
    $scope.listkhachhang = [];
    $scope.listmanhomhang = [];
    $scope.showtable_NCC = false;
    $scope.showtable_NH = false;
    $scope.makhachhang = '';
    $scope.manhomhang = '';
    $scope.selectedKH = null;
    $scope.selectedMaNH = null;
    $scope.tungay = '';
    $scope.denngay = '';

    var macongty = $("#macongty").val();

    $scope.Timkhachhang = function (key) {
        if (key && key.length >= 1) {
            $http({
                method: 'GET',
                url: '/Accounting/ExportPhieuXuatKho/TimKhachHangGiga',
                params: { key: key, macongty: macongty }
            }).then(function (response) {
                $scope.listkhachhang = response.data;
                $scope.showtable_NCC = true;
            });
        } else {
            $scope.listkhachhang = [];
        }
    };

    $scope.selectKH = function (item) {
        $scope.makhachhang = item.TEN_CONG_TY;
        $scope.selectedKH = item;
        $scope.showtable_NCC = false;
    };

    $scope.TimManhomhang = function (key) {
        if (key && key.length >= 1) {
            $http({
                method: 'GET',
                url: '/Accounting/ExportPhieuXuatKho/TimMaNhomHangGiga',
                params: { key: key, macongty: macongty }
            }).then(function (response) {
                $scope.listmanhomhang = response.data;
                $scope.showtable_NH = true;
            });
        } else {
            $scope.listmanhomhang = [];
        }
    };

    $scope.selectMaNH = function (item) {
        $scope.manhomhang = item.MA_NHOM_HANG;
        $scope.selectedMaNH = item;
        $scope.showtable_NH = false;
    };

    $scope.Laydulieu = function () {
        var tungay = $("#tungay").val();
        var denngay = $("#denngay").val();
        var makh = $scope.selectedKH ? $scope.selectedKH.MA_KHACH_HANG : '';
        var manhomhang = $scope.selectedMaNH ? $scope.selectedMaNH.MA_NHOM_HANG : '';

        if (!tungay || !denngay) {
            alert("Vui lòng chọn từ ngày và đến ngày!");
            return;
        }

        $scope.loading = true;

        $http({
            method: 'GET',
            url: '/Accounting/ExportPhieuXuatKho/LayDuLieuGiga',
            params: {
                tungay: tungay,
                denngay: denngay,
                makh: makh,
                manhomhang: manhomhang,
                macongty: macongty
            }
        }).then(function (response) {
            $scope.data = response.data;
            $scope.loading = false;
        }, function (error) {
            alert("Có lỗi xảy ra khi lấy dữ liệu!");
            $scope.loading = true;
        });
    };

    $scope.XuatExcel = function () {
        var tungay = $("#tungay").val();
        var denngay = $("#denngay").val();
        var makh = $scope.selectedKH ? $scope.selectedKH.MA_KHACH_HANG : '';
        var manhomhang = $scope.selectedMaNH ? $scope.selectedMaNH.MA_NHOM_HANG : '';

        if (!tungay || !denngay) {
            alert("Vui lòng chọn từ ngày và đến ngày!");
            return;
        }

        var url = '/Accounting/ExportPhieuXuatKho/XuatExcelGiga'
            + '?tungay=' + encodeURIComponent(tungay)
            + '&denngay=' + encodeURIComponent(denngay)
            + '&makh=' + encodeURIComponent(makh)
            + '&manhomhang=' + encodeURIComponent(manhomhang)
            + '&macongty=' + encodeURIComponent(macongty);

        $window.open(url, '_blank');
    };
});
