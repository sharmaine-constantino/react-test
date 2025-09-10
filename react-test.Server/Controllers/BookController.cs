using Microsoft.AspNetCore.Mvc;
using react_test.Server.Models;

namespace react_test.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookController : Controller
    {
        private static List<Books> books = new List<Books>
        {
            new Books { Id = 1, Title = "Book One", Author = "Author A" },
            new Books { Id = 2, Title = "Book Two", Author = "Author B" }
        };

        [HttpGet]
        public IActionResult GetBooks() => Ok(books);

        [HttpPost]
        public IActionResult AddBook([FromBody] Books newBook)
        {
            if (newBook == null || string.IsNullOrWhiteSpace(newBook.Title) || string.IsNullOrWhiteSpace(newBook.Author))
            {
                return BadRequest("Invalid book data.");
            }
            newBook.Id = books.Max(b => b.Id) + 1;
            books.Add(newBook);
            return CreatedAtAction(nameof(GetBooks), new { id = newBook.Id }, newBook);
        }

        [HttpDelete]
        public IActionResult DeleteBook(int id)
        {
            var book = books.FirstOrDefault(b => b.Id == id);
            if (book == null)
            {
                return NotFound("Book not found.");
            }
            books.Remove(book);
            return NoContent();
        }
    }
}
