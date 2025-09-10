using Microsoft.AspNetCore.Mvc;

namespace react_test.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : Controller
    {
/*        public IActionResult Index()
        {
            return View();
        }*/

        [HttpGet]
        public IActionResult GetUser()
        {
            var user = new[]
            {
                new {  id = 1,
                name = "John Doe",
                email = "jd@gmail.com"}
              
            };
            return Ok(user);
        }
    }
}
