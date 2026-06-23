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

    public IActionResult Index() {
        return View(new SmartPasteFormViewModel { });
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error() {
        return View();
    }
}
