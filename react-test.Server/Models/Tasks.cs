using Microsoft.AspNetCore.Mvc;

namespace react_test.Server.Models
{
    public class Tasks
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public bool IsCompleted { get; set; }
    }
}
