import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { type OpenAI } from 'openai';
import { DxTextAreaModule } from 'devextreme-angular';
import {
  AIIntegration,
  RequestParams,
  Response,
} from 'devextreme-angular/common/ai-integration';
import { DxButtonModule, type DxButtonTypes } from 'devextreme-angular/ui/button';
import { DxFormModule, DxFormComponent } from 'devextreme-angular/ui/form';

import { Service } from './app.service';

type AIMessage = (OpenAI.ChatCompletionUserMessageParam | OpenAI.ChatCompletionSystemMessageParam) & {
  content: string;
};

@Component({
  selector: 'app-root',
  templateUrl: `./app.component.html`,
  styleUrls: [`./app.component.scss`],
  providers: [Service],
  imports: [
    DxButtonModule,
    DxFormModule,
    DxTextAreaModule,
  ],
})

export class AppComponent implements AfterViewInit {
  @ViewChild(DxFormComponent, { static: false }) form!: DxFormComponent;

  private readonly stylingMode = 'filled';

  colCountByScreen = {
    xs: 2,
    sm: 2,
    md: 2,
    lg: 2,
  };

  amountDueEditorOptions = { placeholder: '$0.00', stylingMode: this.stylingMode };

  amountDueAIOptions = { instruction: 'Format as the following: $0.00' };

  statementDueEditorOptions = { placeholder: 'MM/DD/YYYY', stylingMode: this.stylingMode };

  statementDueAIOptions = { instruction: 'Format as the following: MM/DD/YYYY' };

  textEditorOptions = { stylingMode: this.stylingMode };

  phoneEditorOptions = { placeholder: '(000) 000-0000', stylingMode: this.stylingMode };

  phoneAIOptions = { instruction: 'Format as the following: (000) 000-0000' };

  emailAIOptions = { instruction: 'Do not fill this field if the text contains an invalid email address. A valid email is in the following format: email@example.com' };

  zipEditorOptions = { stylingMode: this.stylingMode, mode: 'text' as const, value: null };

  zipAIOptions = { instruction: 'If the text does not contain a ZIP, determine the ZIP code from the provided address.' };

  resetButtonOptions: DxButtonTypes.Properties = {
    stylingMode: 'outlined',
    type: 'normal',
  };

  smartPasteButtonOptions: DxButtonTypes.Properties = {
    stylingMode: 'contained',
    type: 'default',
  };

  serverLink: string;

  aiIntegration: AIIntegration;

  text: string;

  private service: Service;

  constructor(service: Service) {
    this.service = service;
    this.serverLink = service.getServerLink();

    this.aiIntegration = new AIIntegration({
      sendRequest: this.sendRequest.bind(this),
    });

    this.text = service.getDefaultText();
  }

  ngAfterViewInit() {
    const form = this.form?.instance;

    form?.registerKeyHandler('V', (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey) {
        navigator.clipboard.readText()
          .then((clipboardText) => {
            if (clipboardText) {
              form.smartPaste(clipboardText);
            } else {
              this.service.showNotification('Clipboard is empty. Copy text before pasting', '#form');
            }
          })
          .catch(() => {
            this.service.showNotification('Could not access the clipboard', '#form');
          });
      }
    });
  }

  sendRequest({ prompt }: RequestParams): Response {
    const controller = new AbortController();
    const signal = controller.signal;

    const aiPrompt: AIMessage[] = [
      { role: 'system', content: prompt.system || '' },
      { role: 'user', content: prompt.user || '' },
    ];
    const promise = this.getAIResponse(aiPrompt, signal);

    promise.catch(() => {
      this.service.showNotification('Something went wrong. Please try again.', '#form', true);
    });

    const result: Response = {
      promise,
      abort: () => {
        controller.abort();
      },
    };

    return result;
  }

  async getAIResponse(messages: AIMessage[], signal: AbortSignal) {
     const response = await fetch(this.serverLink, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages }),
        signal,
    });

    const data = await response.json();
    return data.text;
  }

  onCopy() {
    navigator.clipboard.writeText(this.text);
    this.service.showNotification('Text copied to clipboard', '#textarea', false, '0 -20');
  }
}
