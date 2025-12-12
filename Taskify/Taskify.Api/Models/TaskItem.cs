using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Taskify.Api.Models
{
    public enum Priority { Low, Medium, High }
    public enum Status { Pending, Completed }

    public class TaskItem
    {
        public int Id { get; set; }
        [Required] public string Title { get; set; }
        public string Description { get; set; }
        public DateTime? DueDate { get; set; }
        public Priority Priority { get; set; }
        public Status Status { get; set; }

        // ownership
        [Required] public int OwnerId { get; set; }
        [ForeignKey("OwnerId")] public User Owner { get; set; }
    }
}
