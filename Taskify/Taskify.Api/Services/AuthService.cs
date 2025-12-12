using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Taskify.Api.Data;
using Taskify.Api.Models;

namespace Taskify.Api.Services
{

    public class AuthService : IAuthService
    {
        private readonly AppDbContext _db;
        private readonly IConfiguration _cfg;
        private readonly PasswordHasher<User> _hasher = new();

        public AuthService(AppDbContext db, IConfiguration cfg) { _db = db; _cfg = cfg; }

        public async Task<User> RegisterAsync(string userName, string password)
        {
            if (await _db.Users.AnyAsync(u => u.UserName == userName)) throw new Exception("User exists");
            var user = new User { UserName = userName };
            user.PasswordHash = _hasher.HashPassword(user, password);
            _db.Users.Add(user);
            await _db.SaveChangesAsync();
            return user;
        }

        public async Task<string> LoginAsync(string userName, string password)
        {
            var user = await _db.Users.FirstOrDefaultAsync(u => u.UserName == userName);
            if (user == null) return null;
            var verify = _hasher.VerifyHashedPassword(user, user.PasswordHash, password);
            if (verify == PasswordVerificationResult.Failed) return null;

            // create JWT
            var key = Encoding.UTF8.GetBytes(_cfg["Jwt:Key"]);
            var tokenHandler = new JwtSecurityTokenHandler();
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[] {
        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.UserName)
      }),
                Expires = DateTime.UtcNow.AddMinutes(double.Parse(_cfg["Jwt:ExpiresMinutes"])),
                Issuer = _cfg["Jwt:Issuer"],
                Audience = _cfg["Jwt:Audience"],
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
           
        }

    }

}