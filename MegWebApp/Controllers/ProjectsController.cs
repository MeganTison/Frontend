using Microsoft.AspNetCore.Mvc;

namespace MegWebApp.Controllers
{
    public class ProjectsController : Controller
    {
        [Route("admin/projects")]
        public IActionResult Index()
        {
            return View();
        }
    }
}
