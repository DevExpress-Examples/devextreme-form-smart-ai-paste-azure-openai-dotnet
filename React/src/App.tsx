import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';
import 'devextreme/dist/css/dx.fluent-next.blue.light.css';
import './App.css';
import { Button } from 'devextreme-react/button';
import {
  Form,
  Item,
  GroupItem,
  ButtonItem,
} from 'devextreme-react/form';
import type { FormRef } from 'devextreme-react/form';
import { TextArea } from 'devextreme-react/text-area';
import type { TextAreaTypes } from 'devextreme-react/text-area';
import {
  defaultText,
  colCountByScreen,
  amountDueEditorOptions,
  amountDueAIOptions,
  statementDueEditorOptions,
  statementDueAIOptions,
  textEditorOptions,
  phoneEditorOptions,
  phoneAIOptions,
  emailAIOptions,
  emailValidationRules,
  zipEditorOptions,
  zipAIOptions,
  smartPasteButtonOptions,
  resetButtonOptions,
} from './data.ts';
import { showNotification, aiIntegration } from './service.ts';

const inputAttr = { 'aria-labelledby': 'textarea-label' };

function App(): React.JSX.Element {
  const formRef = useRef<FormRef>(null);
  const [text, setText] = useState<string>(defaultText);

  const onCopy = useCallback(() => {
    navigator.clipboard.writeText(text);
    showNotification('Text copied to clipboard', '#textarea', false, '0 -20');
  }, [text]);

  const shortcutHandler = useCallback((event: KeyboardEvent): void => {
    if (event.ctrlKey && event.shiftKey) {
      navigator.clipboard.readText()
        .then((clipboardText: string): void => {
          if (clipboardText) {
            formRef.current?.instance().smartPaste(clipboardText);
          } else {
            showNotification('Clipboard is empty. Copy text before pasting', '#form');
          }
        })
        .catch((): void => {
          showNotification('Could not access the clipboard', '#form');
        });
    }
  }, []);

  useEffect(() => {
    formRef.current?.instance().registerKeyHandler('V', shortcutHandler);
  }, [shortcutHandler]);

  const onTextAreaValueChanged = useCallback((e: TextAreaTypes.ValueChangedEvent): void => {
    setText(e.value);
  }, []);

  return (
      <React.Fragment>
        <div id="textarea-label" className="instruction">
          Copy text from the editor below to the clipboard. Edit the text to see how your changes affect Smart Paste result.
        </div>
        <div className="instruction">
          Paste text from the clipboard to populate the form. Press Ctrl+Shift+V (when the form is focused) or use the &quot;Smart Paste&quot; button under the form.        </div>
        <div className="textarea-container">
          <Button
              text="Copy Text"
              icon="copy"
              stylingMode="contained"
              type="default"
              width="fit-content"
              onClick={onCopy}
          />
          <TextArea
              id="textarea"
              inputAttr={inputAttr}
              value={text}
              stylingMode="filled"
              height="100%"
              onValueChanged={onTextAreaValueChanged}
          />
        </div>
        <Form
            id="form"
            ref={formRef}
            labelMode="outside"
            labelLocation="top"
            showColonAfterLabel={false}
            minColWidth={220}
            aiIntegration={aiIntegration}
        >
          <GroupItem colCountByScreen={colCountByScreen} caption="Billing Summary">
            <Item
                dataField="Amount Due"
                editorType="dxTextBox"
                editorOptions={amountDueEditorOptions}
                aiOptions={amountDueAIOptions}
            />
            <Item
                dataField="Statement Date"
                editorType="dxDateBox"
                editorOptions={statementDueEditorOptions}
                aiOptions={statementDueAIOptions}
            />
          </GroupItem>
          <GroupItem colCountByScreen={colCountByScreen} caption="Billing Information">
            <Item
                dataField="First Name"
                editorType="dxTextBox"
                editorOptions={textEditorOptions}
            />
            <Item
                dataField="Last Name"
                editorType="dxTextBox"
                editorOptions={textEditorOptions}
            />
            <Item
                dataField="Phone Number"
                editorType="dxTextBox"
                editorOptions={phoneEditorOptions}
                aiOptions={phoneAIOptions}
            />
            <Item
                dataField="Email"
                editorType="dxTextBox"
                editorOptions={textEditorOptions}
                aiOptions={emailAIOptions}
                validationRules={emailValidationRules}
            />
          </GroupItem>
          <GroupItem colCountByScreen={colCountByScreen} caption="Billing Address">
            <Item
                dataField="Street Address"
                editorType="dxTextBox"
                editorOptions={textEditorOptions}
            />
            <Item
                dataField="City"
                editorType="dxTextBox"
                editorOptions={textEditorOptions}
            />
            <Item
                dataField="State/Province/Region"
                editorType="dxTextBox"
                editorOptions={textEditorOptions}
            />
            <Item
                dataField="ZIP"
                editorType="dxNumberBox"
                editorOptions={zipEditorOptions}
                aiOptions={zipAIOptions}
            />
          </GroupItem>
          <GroupItem cssClass="buttons-group" colCountByScreen={colCountByScreen}>
            <ButtonItem buttonOptions={smartPasteButtonOptions} name="smartPaste" />
            <ButtonItem buttonOptions={resetButtonOptions} name="reset" />
          </GroupItem>
        </Form>
      </React.Fragment>
  );
}

export default App;
