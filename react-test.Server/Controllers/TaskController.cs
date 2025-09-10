using Microsoft.AspNetCore.Mvc;
using react_test.Server.Models;

namespace react_test.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskController : Controller
    {
        private static List<Tasks> tasks = new List<Tasks>
        {
            new Tasks { Id = 1, Title = "Task 1", IsCompleted = false },
            new Tasks{ Id = 2, Title = "Task 2", IsCompleted = true },
        };
        [HttpGet]
        public ActionResult<IEnumerable<Tasks>> GetTasks()
        {
            try {
                return Ok(tasks);
                // Simulate a potential error for demonstration purposes
                // throw new Exception("Simulated server error.");
            }
            catch (Exception ex)
            {
                // Log the exception (not implemented here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An error occurred while processing your request.");
            }


        } //returns list of tasks

        [HttpGet("{id}")]
        public ActionResult<Tasks> GetTask(int id) //returns a single task by id
        {
            try {
                var task = tasks.FirstOrDefault(t => t.Id == id);
                if (task == null)
                {
                    return NotFound("Task not found.");
                }
                return Ok(task);
            }
            catch (Exception ex)
            {
                // Log the exception (not implemented here)
                Console.WriteLine(ex.Message);
                return StatusCode(500, "An error occurred while processing your request.");
            }

        }

        [HttpPost]
        public ActionResult<Tasks> AddTask([FromBody] Tasks newTask) //adds a new task
        {
            if (newTask == null || string.IsNullOrWhiteSpace(newTask.Title))
            {
                return BadRequest("Invalid task data.");
            }
            newTask.Id = tasks.Max(t => t.Id) + 1;
            tasks.Add(newTask);
            return CreatedAtAction(nameof(GetTask), new { id = newTask.Id }, newTask);
        }

        [HttpPut("{id}")]
        public ActionResult<Tasks> UpdateTask([FromBody] Tasks updatedTask) //updates an existing task
        {
            if (updatedTask == null || string.IsNullOrWhiteSpace(updatedTask.Title))
            {
                return BadRequest("Invalid task data.");
            }
            var existingTask = tasks.FirstOrDefault(t => t.Id == updatedTask.Id);
            if (existingTask == null)
            {
                return NotFound("Task not found.");
            }
            existingTask.Title = updatedTask.Title;
            existingTask.IsCompleted = updatedTask.IsCompleted;
            return Ok(existingTask);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteTask(int id) //deletes a task by id
        {
            var task = tasks.FirstOrDefault(t => t.Id == id);
            if (task == null)
            {
                return NotFound("Task not found.");
            }
            tasks.Remove(task);
            return NoContent();
        }

    }
}
