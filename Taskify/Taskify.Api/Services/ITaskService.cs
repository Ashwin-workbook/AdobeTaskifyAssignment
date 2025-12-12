using Taskify.Api.Models;
namespace Taskify.Api.Services
{

    public interface ITaskService
    {
        Task<TaskItem> CreateTaskAsync(TaskItem item);
        Task<TaskItem> UpdateTaskAsync(TaskItem item);
        Task<bool> DeleteTaskAsync(int id, int ownerId);
        Task<TaskItem> GetByIdAsync(int id, int ownerId);
        Task<List<TaskItem>> GetListAsync(int ownerId, string status = null, string priority = null);
    }

}