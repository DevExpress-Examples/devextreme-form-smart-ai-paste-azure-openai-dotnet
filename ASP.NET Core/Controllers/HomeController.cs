using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using ASP_NET_Core.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.AI;

namespace ASP_NET_Core.Controllers;
public class HomeController: Controller {

    private readonly IChatClient _chatClient;

    public HomeController(IChatClient chatClient) {
        _chatClient = chatClient;
    }

    public IActionResult Index() {
        return View(new SmartPasteFormViewModel { });
    }

    [HttpPost]
    public async Task<IActionResult> GetAIResponse(
        [FromBody] OpenAIRequest request,
        CancellationToken cancellationToken
    ) {
        var messages = request.Messages.Select(m => new ChatMessage(
            m.Role == "system" ? ChatRole.System : ChatRole.User,
            m.Content
        )).ToList();

        var options = new ChatOptions { };

        var response = await _chatClient.GetResponseAsync(messages, options, cancellationToken);
        var result = new { text = response.Text ?? string.Empty };

        return Ok(result);
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error() {
        return View();
    }
    public record OpenAIRequest(List<OpenAIMessage> Messages);

    public record OpenAIMessage(string Role, string Content);
}
