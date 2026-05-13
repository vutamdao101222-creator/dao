using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace WebApplication.Areas.Accounting.Controllers
{
    public class ExportPhieuXuatKhoController : Controller
    {
        public ActionResult XuatChiTietDonGiga()
        {
            return View();
        }

        public JsonResult TimKhachHangGiga(string key, string macongty)
        {
            var list = new List<object>();
            using (var conn = new SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString))
            {
                conn.Open();
                using (var cmd = new SqlCommand(@"
                    SELECT TOP 20 MA_KHACH_HANG, TEN_CONG_TY, EMAIL 
                    FROM KHACH_HANG 
                    WHERE TRUC_THUOC = 'GIGA' 
                      AND MA_CONG_TY = @macongty
                      AND (MA_KHACH_HANG LIKE '%' + @key + '%' 
                           OR TEN_CONG_TY LIKE '%' + @key + '%'
                           OR EMAIL LIKE '%' + @key + '%')
                    ORDER BY TEN_CONG_TY", conn))
                {
                    cmd.Parameters.AddWithValue("@key", key ?? "");
                    cmd.Parameters.AddWithValue("@macongty", macongty ?? "");
                    using (var reader = cmd.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            list.Add(new
                            {
                                MA_KHACH_HANG = reader["MA_KHACH_HANG"]?.ToString(),
                                TEN_CONG_TY = reader["TEN_CONG_TY"]?.ToString(),
                                EMAIL = reader["EMAIL"]?.ToString()
                            });
                        }
                    }
                }
            }
            return Json(list, JsonRequestBehavior.AllowGet);
        }

        public JsonResult TimMaNhomHangGiga(string key, string macongty)
        {
            var list = new List<object>();
            using (var conn = new SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString))
            {
                conn.Open();
                using (var cmd = new SqlCommand(@"
                    SELECT DISTINCT MA_NHOM_HANG 
                    FROM NHOM_HANG 
                    WHERE TRUC_THUOC = 'GIGA'
                      AND MA_CONG_TY = @macongty
                      AND MA_NHOM_HANG LIKE '%' + @key + '%'
                    ORDER BY MA_NHOM_HANG", conn))
                {
                    cmd.Parameters.AddWithValue("@key", key ?? "");
                    cmd.Parameters.AddWithValue("@macongty", macongty ?? "");
                    using (var reader = cmd.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            list.Add(new
                            {
                                MA_NHOM_HANG = reader["MA_NHOM_HANG"]?.ToString()
                            });
                        }
                    }
                }
            }
            return Json(list, JsonRequestBehavior.AllowGet);
        }

        public JsonResult LayDuLieuGiga(string tungay, string denngay, string makh, string manhomhang, string macongty)
        {
            var list = new List<object>();
            using (var conn = new SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString))
            {
                conn.Open();
                using (var cmd = new SqlCommand("sp_XuatChiTietDonGiga", conn))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.CommandTimeout = 120;
                    cmd.Parameters.AddWithValue("@tungay", tungay ?? "");
                    cmd.Parameters.AddWithValue("@denngay", denngay ?? "");
                    cmd.Parameters.AddWithValue("@makh", makh ?? "");
                    cmd.Parameters.AddWithValue("@manhomhang", manhomhang ?? "");
                    cmd.Parameters.AddWithValue("@macongty", macongty ?? "");

                    using (var reader = cmd.ExecuteReader())
                    {
                        var columns = Enumerable.Range(0, reader.FieldCount)
                            .Select(i => reader.GetName(i)).ToList();

                        while (reader.Read())
                        {
                            var row = new Dictionary<string, object>();
                            foreach (var col in columns)
                            {
                                row[col] = reader[col] == DBNull.Value ? null : reader[col];
                            }
                            list.Add(row);
                        }
                    }
                }
            }
            return Json(list, JsonRequestBehavior.AllowGet);
        }

        public ActionResult XuatExcelGiga(string tungay, string denngay, string makh, string manhomhang, string macongty)
        {
            DataTable dt = new DataTable();
            using (var conn = new SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString))
            {
                conn.Open();
                using (var cmd = new SqlCommand("sp_XuatChiTietDonGiga", conn))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.CommandTimeout = 120;
                    cmd.Parameters.AddWithValue("@tungay", tungay ?? "");
                    cmd.Parameters.AddWithValue("@denngay", denngay ?? "");
                    cmd.Parameters.AddWithValue("@makh", makh ?? "");
                    cmd.Parameters.AddWithValue("@manhomhang", manhomhang ?? "");
                    cmd.Parameters.AddWithValue("@macongty", macongty ?? "");

                    using (var adapter = new SqlDataAdapter(cmd))
                    {
                        adapter.Fill(dt);
                    }
                }
            }

            using (var workbook = new ClosedXML.Excel.XLWorkbook())
            {
                var worksheet = workbook.Worksheets.Add("ChiTietDonGiga");
                worksheet.Cell(1, 1).InsertTable(dt);
                worksheet.Columns().AdjustToContents();

                using (var stream = new System.IO.MemoryStream())
                {
                    workbook.SaveAs(stream);
                    var content = stream.ToArray();
                    string fileName = "ChiTietDon_GIGA_" + DateTime.Now.ToString("yyyyMMdd_HHmmss") + ".xlsx";
                    return File(content, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
                }
            }
        }
    }
}
