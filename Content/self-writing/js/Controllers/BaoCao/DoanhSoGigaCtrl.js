app.controller('DoanhSoGigaCtrl', function ($scope, $http) {
    $scope.loading = true;
    $scope.listkhachhang = [];
    $scope.listmanhomhang = [];
    $scope.listdata = [];
    $scope.makhachhang = '';
    $scope.manhomhang = '';
    $scope.selectedKH = null;
    $scope.selectedMaNH = null;
    $scope.showtable_NCC = false;
    $scope.showtable_NH = false;

    var macongty = document.getElementById('macongty').value;

    $scope.Timkhachhang = function (makhachhang) {
        if (makhachhang.length < 1) {
            $scope.listkhachhang = [];
            return;
        }
        $http({
            method: 'GET',
            url: '/Accounting/ExportPhieuXuatKho/TimKhachHang',
            params: {
                key: makhachhang,
                macongty: macongty,
                truc_thuoc: 'GIGA'
            }
        }).then(function (response) {
            $scope.listkhachhang = response.data;
        });
    };

    $scope.selectKH = function (item) {
        $scope.makhachhang = item.TEN_CONG_TY;
        $scope.selectedKH = item.MA_KHACH_HANG;
        $scope.showtable_NCC = false;
    };

    $scope.TimManhomhang = function (manhomhang) {
        if (manhomhang.length < 1) {
            $scope.listmanhomhang = [];
            return;
        }
        $http({
            method: 'GET',
            url: '/Accounting/ExportPhieuXuatKho/TimMaNhomHang',
            params: {
                key: manhomhang,
                macongty: macongty,
                truc_thuoc: 'GIGA'
            }
        }).then(function (response) {
            $scope.listmanhomhang = response.data;
        });
    };

    $scope.selectMaNH = function (item) {
        $scope.manhomhang = item.MA_NHOM_HANG;
        $scope.selectedMaNH = item.MA_NHOM_HANG;
        $scope.showtable_NH = false;
    };

    $scope.Laydulieu = function () {
        var tungay = document.getElementById('tungay').value;
        var denngay = document.getElementById('denngay').value;

        if (!tungay || !denngay) {
            alert('Vui lòng chọn khoảng thời gian!');
            return;
        }

        $scope.loading = true;

        $http({
            method: 'GET',
            url: '/Accounting/ExportPhieuXuatKho/LayDuLieuChiTietDonGiga',
            params: {
                tungay: tungay,
                denngay: denngay,
                makhachhang: $scope.selectedKH || '',
                manhomhang: $scope.selectedMaNH || '',
                macongty: macongty
            }
        }).then(function (response) {
            $scope.listdata = response.data;
            $scope.loading = false;
        }, function (error) {
            alert('Có lỗi xảy ra khi lấy dữ liệu!');
            $scope.loading = false;
        });
    };

    $scope.XuatExcel = function () {
        var tungay = document.getElementById('tungay').value;
        var denngay = document.getElementById('denngay').value;

        if (!tungay || !denngay) {
            alert('Vui lòng chọn khoảng thời gian!');
            return;
        }

        var url = '/Accounting/ExportPhieuXuatKho/XuatExcelChiTietDonGiga'
            + '?tungay=' + encodeURIComponent(tungay)
            + '&denngay=' + encodeURIComponent(denngay)
            + '&makhachhang=' + encodeURIComponent($scope.selectedKH || '')
            + '&manhomhang=' + encodeURIComponent($scope.selectedMaNH || '')
            + '&macongty=' + encodeURIComponent(macongty);

        window.location.href = url;
    };
});
