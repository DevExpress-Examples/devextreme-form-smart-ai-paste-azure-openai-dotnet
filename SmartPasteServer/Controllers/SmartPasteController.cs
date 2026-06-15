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
				MaxOutputTokens = request.MaxTokens,
				Temperature = request.Temperature,
			};

			var response = await _chatClient.GetResponseAsync(messages, options, cancellationToken);
			var content = response.Text ?? string.Empty;

			return Ok(new
			{
				choices = new[] {
					new {
						message = new {
							role = "assistant",
							content
						},
						finish_reason = "stop",
						index = 0
					}
				}
			});
		}
	}

	public record OpenAIRequest(
		List<OpenAIMessage> Messages,
		string Model,
		int MaxTokens,
		float Temperature
	);

	public record OpenAIMessage(string Role, string Content);
}