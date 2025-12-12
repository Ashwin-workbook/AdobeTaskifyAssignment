using System.ComponentModel.DataAnnotations;

namespace Taskify.Api.Models
{
    public class User
    {
        public int Id { get; set; }
        [Required] public string UserName { get; set; }
        [Required] public string PasswordHash { get; set; } // store hashed
    }
}
