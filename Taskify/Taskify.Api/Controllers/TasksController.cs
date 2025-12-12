using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Taskify.Api.DTOs;
using Taskify.Api.Models;
using Taskify.Api.Services;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly ITaskService _svc;
    public TasksController(ITaskService svc) { _svc = svc; }

    private int OwnerId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] string status, [FromQuery] string priority)
    {
        var list = await _svc.GetListAsync(OwnerId, status, priority);
        var dto = list.Select(t => new TaskDto
        {
            Id = t.Id,
            Title = t.Title,
            Description = t.Description,
            DueDate = t.DueDate,
            Priority = t.Priority.ToString(),
            Status = t.Status.ToString()
        });
        return Ok(dto);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var t = await _svc.GetByIdAsync(id, OwnerId);
        if (t == null) return NotFound();
        return Ok(new TaskDto { Id = t.Id, Title = t.Title, Description = t.Description, DueDate = t.DueDate, Priority = t.Priority.ToString(), Status = t.Status.ToString() });
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] TaskDto dto)
    {
        var item = new TaskItem
        {
            Title = dto.Title,
            Description = dto.Description,
            DueDate = dto.DueDate,
            Priority = Enum.TryParse<Priority>(dto.Priority, true, out var p) ? p : Priority.Medium,
            Status = Enum.TryParse<Status>(dto.Status, true, out var s) ? s : Status.Pending,
            OwnerId = OwnerId
        };
        var created = await _svc.CreateTaskAsync(item);
        dto.Id = created.Id;
        return CreatedAtAction(nameof(Get), new { id = created.Id }, dto);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] TaskDto dto)
    {
        var existing = await _svc.GetByIdAsync(id, OwnerId);
        if (existing == null) return NotFound();
        existing.Title = dto.Title;
        existing.Description = dto.Description;
        existing.DueDate = dto.DueDate;
        existing.Priority = Enum.TryParse<Priority>(dto.Priority, true, out var p) ? p : existing.Priority;
        existing.Status = Enum.TryParse<Status>(dto.Status, true, out var s) ? s : existing.Status;
        await _svc.UpdateTaskAsync(existing);
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var ok = await _svc.DeleteTaskAsync(id, OwnerId);
        if (!ok) return NotFound();
        return NoContent();
    }
}
