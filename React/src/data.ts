import type { ITextBoxOptions } from 'devextreme-react/text-box';
import type { IDateBoxOptions } from 'devextreme-react/date-box';
import type { INumberBoxOptions } from 'devextreme-react/number-box';
import type { ValidationRule } from 'devextreme-react/common';
import type { ButtonTypes } from 'devextreme-react/button';
import { type OpenAI } from 'openai';

export const SMART_PASTE_SERVER_URL = 'http://localhost:5005/api/SmartPaste/GetAIResponse';

export type AIMessage = (OpenAI.ChatCompletionUserMessageParam | OpenAI.ChatCompletionSystemMessageParam) & {
  content: string;
};

export const defaultText = `Payment: Amount - $123.00
Statement Date: 10/15/2024
Name: John Smith
Contact: (123) 456-7890
Email: john@myemail.com
Address:
- 123 Elm St Apt 4B
- New York, NY 10001
`;

const stylingMode = 'filled';

export const amountDueEditorOptions: ITextBoxOptions = {
  placeholder: '$0.00',
  stylingMode,
};

export const amountDueAIOptions = {
  instruction: 'Format as the following: $0.00',
};

export const statementDueEditorOptions: IDateBoxOptions = {
  placeholder: 'MM/DD/YYYY',
  stylingMode,
};

export const statementDueAIOptions = {
  instruction: 'Format as the following: MM/DD/YYYY',
};

export const textEditorOptions: ITextBoxOptions = {
  stylingMode,
};

export const phoneEditorOptions: ITextBoxOptions = {
  placeholder: '(000) 000-0000',
  stylingMode,
};

export const phoneAIOptions = {
  instruction: 'Format as the following: (000) 000-0000',
};

export const emailValidationRules: ValidationRule[] = [
  { type: 'email' },
];

export const emailAIOptions = {
  instruction:
        'Do not fill this field if the text contains an invalid email address. A valid email is in the following format: email@example.com',
};

export const zipEditorOptions: INumberBoxOptions = {
  stylingMode,
  mode: 'text',
};

export const zipAIOptions = {
  instruction:
        'If the text does not contain a ZIP, determine the ZIP code from the provided address.',
};

export const resetButtonOptions: ButtonTypes.Properties = {
  stylingMode: 'outlined',
  type: 'normal',
};

export const smartPasteButtonOptions: ButtonTypes.Properties = {
  stylingMode: 'contained',
  type: 'default',
};

export const colCountByScreen = {
  xs: 2,
  sm: 2,
  md: 2,
  lg: 2,
};
