using Microsoft.EntityFrameworkCore;
using Taskify.Api.Data;
using Taskify.Api.Models;
namespace Taskify.Api.Services
{

    public class TaskService : ITaskService
    {
        private readonly AppDbContext _db;
        public TaskService(AppDbContext db) { _db = db; }

        public async Task<TaskItem> CreateTaskAsync(TaskItem item)
        {
            _db.Tasks.Add(item);
            await _db.SaveChangesAsync();
            return item;
        }

        public async Task<TaskItem> UpdateTaskAsync(TaskItem item)
        {
            _db.Tasks.Update(item);
            await _db.SaveChangesAsync();
            return item;
        }

        public async Task<bool> DeleteTaskAsync(int id, int ownerId)
        {
            var t = await _db.Tasks.FirstOrDefaultAsync(x => x.Id == id && x.OwnerId == ownerId);
            if (t == null) return false;
            _db.Tasks.Remove(t);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<TaskItem> GetByIdAsync(int id, int ownerId) =>
          await _db.Tasks.FirstOrDefaultAsync(x => x.Id == id && x.OwnerId == ownerId);

        public async Task<List<TaskItem>> GetListAsync(int ownerId, string status = null, string priority = null)
        {
            var q = _db.Tasks.Where(t => t.OwnerId == ownerId).AsQueryable();

            if (!string.IsNullOrEmpty(status) && Enum.TryParse<Status>(status, true, out var st) && status != "All Statuses") q = q.Where(t => t.Status == st);
            if (!string.IsNullOrEmpty(priority) && Enum.TryParse<Priority>(priority, true, out var pr) && priority != "All Priorities") q = q.Where(t => t.Priority == pr);
            
            return await q.OrderBy(t => t.DueDate).ToListAsync();
        }
    }

}