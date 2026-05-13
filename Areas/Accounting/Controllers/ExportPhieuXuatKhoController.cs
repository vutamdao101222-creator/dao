using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace HopLong.Areas.Accounting.Controllers
{
    public partial class ExportPhieuXuatKhoController : Controller
    {
        public ActionResult XuatChiTietDonRetail()
        {
            return View();
        }

        public ActionResult XuatChiTietDonGiga()
        {
            return View();
        }
    }
}
