using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.AI;

namespace SmartPasteServer.Controllers
{
	[ApiController]
	[Route("api/[controller]/[action]")]
	public class SmartPasteController : ControllerBase
	{
		private readonly IChatClient _chatClient;

		public SmartPasteController(IChatClient chatClient)
		{
			_chatClient = chatClient;
		}

		[HttpPost]
		public async Task<IActionResult> GetAIResponse(
			[FromBody] OpenAIRequest request,
			CancellationToken cancellationToken
		)
		{
			var messages = request.Messages.Select(m => new ChatMessage(
				m.Role == "system" ? ChatRole.System : ChatRole.User,
				m.Content
			)).ToList();

			var options = new ChatOptions
			{
				MaxOutputTokens = 1000,
				Temperature = 0.7f,
			};

			var response = await _chatClient.GetResponseAsync(messages, options, cancellationToken);
			var content = response.Text ?? string.Empty;
			var result = new { text = content };

			return Ok(result);
		}
	}

	public record OpenAIRequest(List<OpenAIMessage> Messages);

	public record OpenAIMessage(string Role, string Content);
}