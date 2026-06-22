import { Injectable } from '@angular/core';
import notify from 'devextreme/ui/notify';

const SMART_PASTE_SERVER_URL = 'http://localhost:5005/api/SmartPaste/GetAIResponse';

const defaultText = `Payment: Amount - $123.00
Statement Date: 10/15/2024
Name: John Smith
Contact: (123) 456-7890
Email: john@myemail.com
Address:
- 123 Elm St Apt 4B
- New York, NY 10001
`;

@Injectable({
  providedIn: 'root',
})
export class Service {
  getDefaultText() {
    return defaultText;
  }

  getServerLink() {
    return SMART_PASTE_SERVER_URL;
  }

  showNotification(message: string, of: string, isError?: boolean, offset?: string) {
    notify({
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
    }, isError ? 'error' : 'info', 1500);
  }
}
