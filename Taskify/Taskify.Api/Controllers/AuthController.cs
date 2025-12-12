using Microsoft.AspNetCore.Mvc;
using Taskify.Api.DTOs;
using Taskify.Api.Services;
using Microsoft.Extensions.Configuration;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;
    private readonly IConfiguration _configuration;
    public AuthController(IAuthService auth, IConfiguration configuration) { _auth = auth; _configuration = configuration; }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] AuthRequest req)
    {
        try
        {
            var user = await _auth.RegisterAsync(req.UserName, req.Password);
            return Ok(new { user.Id, user.UserName });
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] AuthRequest req)
    {
        var token = await _auth.LoginAsync(req.UserName, req.Password);
        if (token == null) return Unauthorized(new { message = "Invalid credentials" });
        return Ok(new AuthResponse { Token = token, Expires = DateTime.UtcNow.AddMinutes(double.Parse(_configuration["Jwt:ExpiresMinutes"])) });
    }
}
