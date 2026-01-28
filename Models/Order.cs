namespace Dubo.api.Models
{
    public class Order
    {
        public int Id { get; set; }

        public string From { get; set; } = string.Empty;

        public string To { get; set; } = string.Empty;

        public DateTime Date { get; set; } = DateTime.Now;

        public string Status { get; set; } = "Noua";
    }
}
