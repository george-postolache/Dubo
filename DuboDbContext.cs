using System.Collections.Generic;
using Dubo.api.Models;
using Microsoft.EntityFrameworkCore;

namespace Dubo.api
{
    public class DuboDbContext : DbContext
    {
        public DuboDbContext(DbContextOptions<DuboDbContext> options)
            : base(options)
        {
        }

        public DbSet<Order> Order => Set<Order>();
    }
}
