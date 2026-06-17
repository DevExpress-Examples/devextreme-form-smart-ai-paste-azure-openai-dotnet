import { AIIntegration } from 'devextreme-react/common/ai-integration';
import type {
  AIResponse,
  RequestParams,
  Response,
} from 'devextreme-react/common/ai-integration';
import notify from 'devextreme/ui/notify';
import { type AIMessage, SMART_PASTE_SERVER_URL } from './data.ts';

export function showNotification(
  message: string,
  of: string,
  isError?: boolean,
  offset?: string,
): void {
  notify(
    {
      message,
      position: {
        my: 'bottom center',
        at: 'bottom center',
        of,
        offset: offset ?? '0 -50',
      },
      width: 'fit-content',
      maxWidth: 'fit-content',
      minWidth: 'fit-content',
    },
    isError ? 'error' : 'info',
    1500,
  );
}

export async function getAIResponse(
  messages: AIMessage[],
  signal: AbortSignal,
): Promise<AIResponse> {
  const response = await fetch(SMART_PASTE_SERVER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
    signal,
  });
  const data = await response.json();
  return data.text;
}

export const aiIntegration = new AIIntegration({
  sendRequest({ prompt }: RequestParams): Response {
    const controller = new AbortController();
    const signal = controller.signal;

    const aiPrompt: AIMessage[] = [
      {
        role: 'system',
        content: prompt.system ?? '',
      },
      {
        role: 'user',
        content: prompt.user ?? '',
      },
    ];

    const promise = getAIResponse(aiPrompt, signal);

    promise.catch((): void => {
      showNotification(
        'Something went wrong. Please try again.',
        '#form',
        true,
      );
    });

    return {
      promise,
      abort: (): void => {
        controller.abort();
      },
    };
  },
});
