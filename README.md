<!-- default badges list -->
![](https://img.shields.io/endpoint?url=https://codecentral.devexpress.com/api/v1/VersionRange/1270232506/26.1.3%2B)
[![](https://img.shields.io/badge/Open_in_DevExpress_Support_Center-FF7200?style=flat-square&logo=DevExpress&logoColor=white)](https://supportcenter.devexpress.com/ticket/details/T1330479)
[![](https://img.shields.io/badge/📖_How_to_use_DevExpress_Examples-e9f6fc?style=flat-square)](https://docs.devexpress.com/GeneralInformation/403183)
[![](https://img.shields.io/badge/💬_Leave_Feedback-feecdd?style=flat-square)](#does-this-example-address-your-development-requirementsobjectives)
<!-- default badges end -->
# DevExtreme Form - Smart Paste - Azure OpenAI Integration (.NET)

This example integrates the [DevExtreme Form](https://js.devexpress.com/Documentation/Guide/UI_Components/Form/Overview/) [Smart Paste](https://js.devexpress.com/Demos/WidgetsGallery/Demo/Form/SmartPaste/) feature with [Azure OpenAI](https://azure.microsoft.com/en-us/pricing/details/azure-openai/) using a minimal ASP.NET Web API backend.

![DevExtreme Form - Smart Paste - Azure OpenAI (.NET) Integration](images/devextreme-form-smart-paste-dotnet.png)

The backend controller ([SmartPasteServer](SmartPasteServer)) handles incoming requests from the UI component and calls Azure OpenAI APIs. The controller returns AI responses to the client app (Angular/React/Vue/jQuery/ASP.NET Core) and updates Form fields.

## Run the Server

To run the backend application, use the following instructions: [SmartPasteServer README](SmartPasteServer/README.md).

## Files to Review

- **Angular**
    - [app.component.html](Angular/src/app/app.component.html)
    - [app.component.ts](Angular/src/app/app.component.ts)
- **React**
    - [App.tsx](React/src/App.tsx)
- **Vue**
    - [App.vue](Vue/src/App.vue)
    - [FormContent.vue](Vue/src/components/FormContent.vue)
- **jQuery**
    - [index.html](jQuery/src/index.html)
    - [index.js](jQuery/src/index.js)
- **ASP.NET Core**    
    - [Index.cshtml](ASP.NET%20Core/Views/Home/Index.cshtml)

## Documentation

- [DevExtreme Form Overview](https://js.devexpress.com/Documentation/Guide/UI_Components/Form/Overview/)
- [DevExtreme Form API Reference](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxForm/)
- [DevExtreme Form smartPaste(text) Method](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxForm/Methods/#smartPastetext)

## More Examples

- [DevExtreme Form - Smart Paste Demo](https://js.devexpress.com/Demos/WidgetsGallery/Demo/Form/SmartPaste/)
- [DevExtreme Chat - Azure OpenAI (.NET) Integration](https://github.com/DevExpress-Examples/devextreme-chat-ai-integration-azure-openai-dotnet)

<!-- feedback -->
## Does This Example Address Your Development Requirements/Objectives?

[<img src="https://www.devexpress.com/support/examples/i/yes-button.svg"/>](https://www.devexpress.com/support/examples/survey.xml?utm_source=github&utm_campaign=devextreme-form-smart-ai-paste-azure-openai-dotnet&~~~was_helpful=yes) [<img src="https://www.devexpress.com/support/examples/i/no-button.svg"/>](https://www.devexpress.com/support/examples/survey.xml?utm_source=github&utm_campaign=devextreme-form-smart-ai-paste-azure-openai-dotnet&~~~was_helpful=no)

(you will be redirected to DevExpress.com to submit your response)
<!-- feedback end -->
