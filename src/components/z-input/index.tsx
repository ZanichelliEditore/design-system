import {
  Component,
  ComponentInterface,
  Element,
  Event,
  EventEmitter,
  Listen,
  Method,
  Prop,
  State,
  Watch,
  h,
} from "@stencil/core";
import {Fragment, JSXBase} from "@stencil/core/internal";
import {ControlSize, InputStatus, InputType, LabelPosition} from "../../beans";
import {boolean, randomId} from "../../utils/utils";

@Component({
  tag: "z-input",
  styleUrls: ["styles-general.css", "styles-text.css", "styles-textarea.css", "styles-checkbox-radio.css"],
  shadow: false,
  scoped: true,
})
export class ZInput implements ComponentInterface {
  @Element() hostElement: HTMLZInputElement;

  /** the id of the input element */
  @Prop()
  htmlid = `id-${randomId()}`;

  /** Input type */
  @Prop()
  type: InputType = InputType.TEXT;

  /** the input `name` attribute */
  @Prop()
  name?: string;

  /** the input label */
  @Prop()
  label?: string;

  /** the input `aria-label` */
  @Prop()
  htmlAriaLabel?: string;

  /** the input `aria-expanded`: available for text, password, number, email */
  @Prop()
  htmlAriaExpanded?: string;

  /** the input `aria-controls` (optional): available for text, password, number, email */
  @Prop()
  htmlAriaControls?: string;

  /** the input `aria-autocomplete` (optional): available for text, password, number, email */
  @Prop()
  htmlAriaAutocomplete?: string;

  /** the input `aria-activedescendant` (optional): available for text, password, number, email */
  @Prop()
  htmlAriaActivedescendant?: string;

  /** the input `aria-describedby` (optional) */
  @Prop()
  htmlAriaDescribedby?: string;

  /** the input `aria-labelledby` (optional) */
  @Prop()
  htmlAriaLabelledby?: string;

  /** the input value */
  @Prop({mutable: true})
  value?: string;

  /** the input is disabled */
  @Prop({reflect: true})
  disabled?: boolean = false;

  /** the input is readonly */
  @Prop()
  readonly?: boolean = false;

  /** the input is required (optional): available for text, password, number, email, textarea, checkbox */
  @Prop()
  required?: boolean = false;

  /** checked: available for checkbox, radio */
  @Prop({mutable: true})
  checked?: boolean = false;

  /** indeterminate: available for checkbox */
  @Prop({mutable: true})
  indeterminate?: boolean = false;

  /** the input placeholder (optional) */
  @Prop()
  placeholder?: string;

  /** the input html title (optional) */
  @Prop()
  htmltitle?: string;

  /** the input status (optional): available for text, password, number, email, textarea */
  @Prop()
  status?: InputStatus;

  /** input helper message (optional): available for text, password, number, email, textarea - if set to `false` message won't be displayed */
  @Prop()
  message?: string | boolean = true;

  /** the input label position: available for checkbox, radio */
  @Prop()
  labelPosition?: LabelPosition = LabelPosition.RIGHT;

  /** the input has autocomplete option (optional): available for text, password, number, email */
  @Prop()
  autocomplete?: string;

  /** the input `role` */
  @Prop()
  htmlRole?: string;

  /** render clear icon when typing (optional): available for text */
  @Prop()
  hasclearicon?: boolean = true;

  /** render icon (optional): available for text */
  @Prop()
  icon?: string;

  /** min number value (optional): available for number */
  @Prop()
  min?: number;

  /** Min length value (optional): available for text */
  @Prop()
  minlength?: number;

  /** max number value (optional): available for number */
  @Prop()
  max?: number;

  /** Max length value (optional): available for text */
  @Prop()
  maxlength?: number;

  /** step number value (optional): available for number */
  @Prop()
  step?: number;

  /** pattern value (optional): available for tel, text, search, url, email, password*/
  @Prop()
  pattern?: string;

  /** Available sizes: `big`, `small` and `x-small`. Defaults to `big`. */
  @Prop({reflect: true})
  size?: ControlSize = ControlSize.BIG;

  @State()
  isTyping = false;

  @State()
  passwordHidden = true;

  @State()
  labelState: "default" | "cutout" | "inside";

  private timer;

  private typingtimeout = 300;

  private focused = false;

  private inputRef: HTMLInputElement;

  @Listen("inputCheck", {target: "document"})
  inputCheckListener(e: CustomEvent): void {
    const data = e.detail;
    switch (this.type) {
      case InputType.RADIO:
        if (data.type === InputType.RADIO && data.name === this.name && data.id !== this.htmlid) {
          this.checked = false;
        }
        break;
    }
  }

  @Watch("indeterminate")
  watchIndeterminate(): void {
    this.syncCheckboxIndeterminate();
  }

  @Watch("size")
  @Watch("value")
  watchLabelState(): void {
    this.setLabelState();
  }

  private syncCheckboxIndeterminate(): void {
    if (this.type !== InputType.CHECKBOX || !this.inputRef) {
      return;
    }

    this.inputRef.indeterminate = !!this.indeterminate;
  }

  /** get checked status */
  @Method()
  async isChecked(): Promise<boolean> {
    switch (this.type) {
      case InputType.CHECKBOX:
      case InputType.RADIO:
        return this.checked;
      default:
        console.warn("`isChecked` method is only available for type `checkbox` and `radio`");

        return false;
    }
  }

  /** Emitted on input value change, returns value, validity */
  @Event()
  inputChange: EventEmitter<{value: string; validity: ValidityState}>;

  private emitInputChange(value: string): void {
    if (!this.isTyping) {
      this.emitStartTyping();
    }

    let validity: ValidityState;
    if (this.type === InputType.TEXTAREA) {
      validity = this.getValidity("textarea");
    } else {
      validity = this.getValidity("input");
    }
    this.value = value;
    this.inputChange.emit({value, validity});

    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.emitStopTyping(this.value, validity);
    }, this.typingtimeout);
  }

  /** Emitted when user starts typing */
  @Event()
  startTyping: EventEmitter<void>;

  private emitStartTyping(): void {
    this.isTyping = true;
    this.startTyping.emit();
  }

  /** Emitted when user stops typing */
  @Event()
  stopTyping: EventEmitter<{value: string; validity: ValidityState}>;

  private emitStopTyping(value: string, validity: ValidityState): void {
    this.isTyping = false;
    this.stopTyping.emit({
      value: value,
      validity: validity,
    });
  }

  /** Emitted on checkbox check/uncheck */
  @Event()
  inputCheck: EventEmitter<{
    id: string;
    checked: boolean;
    type: InputType;
    name: string;
    value: string;
    validity: ValidityState;
  }>;

  private emitInputCheck(checked: boolean): void {
    this.inputCheck.emit({
      id: this.htmlid,
      checked: checked,
      type: this.type,
      name: this.name,
      value: this.value,
      validity: this.getValidity("input"),
    });
  }

  /** Emitted on input focus */
  @Event()
  inputFocus: EventEmitter<{id: string}>;

  private emitInputFocus(): void {
    this.focused = true;
    this.inputFocus.emit({id: this.htmlid});
  }

  /** Emitted on input blur */
  @Event()
  inputBlur: EventEmitter<{id: string}>;

  private emitInputBlur(): void {
    this.focused = false;
    this.inputBlur.emit({id: this.htmlid});
  }

  componentWillLoad(): void {
    this.setLabelState();
  }

  private getValidity(type: string): ValidityState {
    const input = this.hostElement.querySelector(type) as HTMLInputElement;

    return input.validity;
  }

  /* START text/password/email/number */

  private getTextAttributes(): JSXBase.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    return {
      id: this.htmlid,
      name: this.name,
      placeholder: this.placeholder,
      value: this.value,
      disabled: this.disabled,
      readonly: this.readonly,
      required: this.required,
      title: this.htmltitle,
      minlength: this.minlength,
      maxlength: this.maxlength,
      class: {
        [`input-${this.status}`]: !!this.status,
      },
      autocomplete: this.autocomplete,
      onInput: (e: InputEvent) => this.emitInputChange((e.target as HTMLInputElement).value),
    };
  }

  private getNumberAttributes(type: InputType): JSXBase.InputHTMLAttributes<HTMLInputElement> {
    if (type != InputType.NUMBER) {
      return;
    }

    return {
      min: this.min,
      max: this.max,
      step: this.step,
    };
  }

  private getPatternAttribute(type: InputType): JSXBase.InputHTMLAttributes<HTMLInputElement> {
    if (
      type != InputType.PASSWORD &&
      type != InputType.TEXT &&
      type != InputType.TEL &&
      type != InputType.SEARCH &&
      type != InputType.URL &&
      type != InputType.EMAIL
    ) {
      return;
    }

    return {
      pattern: this.pattern,
    };
  }

  private inputHasMessage(): boolean {
    if (typeof boolean(this.message) === "boolean") {
      return false;
    }

    return true;
  }

  private getAriaAttributes(): Record<string, string | undefined> {
    return {
      "role": this.htmlRole || undefined,
      "aria-describedby": this.htmlAriaDescribedby || undefined,
      "aria-labelledby": this.htmlAriaLabelledby || undefined,
    };
  }

  private getTextAriaAttributes(): Record<string, string | undefined> {
    return {
      ...this.getAriaAttributes(),
      "aria-expanded": this.htmlAriaExpanded || undefined,
      "aria-controls": this.htmlAriaControls || undefined,
      "aria-autocomplete": this.htmlAriaAutocomplete || undefined,
      "aria-activedescendant": this.htmlAriaActivedescendant || undefined,
      "aria-describedby":
        this.htmlAriaDescribedby || this.inputHasMessage()
          ? this.htmlAriaDescribedby || `${this.htmlid}-message`
          : undefined,
      "aria-invalid": this.status === InputStatus.ERROR ? "true" : undefined,
      "aria-required": this.required ? "true" : undefined,
    };
  }

  private getFocusBlurAttributes(): JSXBase.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    return {
      onFocus: () => {
        this.emitInputFocus();
        this.setLabelState();
      },
      onBlur: () => {
        this.emitInputBlur();
        setTimeout(() => this.setLabelState(), 150);
      },
    };
  }

  private setLabelState(): void {
    if (this.size === ControlSize.BIG) {
      this.labelState = "default";

      return;
    }

    if (!this.value && !this.focused) {
      this.labelState = "inside";

      return;
    }

    this.labelState = "cutout";
  }

  private hasIcon(): boolean {
    return !!this.icon || this.type === InputType.PASSWORD;
  }

  private showPlaceholder(): boolean {
    return !this.label || this.labelState !== "inside";
  }

  private renderInputText(type: InputType = InputType.TEXT): HTMLDivElement {
    const attr = {
      ...this.getTextAttributes(),
      ...this.getNumberAttributes(type),
      ...this.getPatternAttribute(type),
      ...this.getTextAriaAttributes(),
      ...this.getFocusBlurAttributes(),
      "aria-label": this.htmlAriaLabel || undefined,
    };

    attr.class = {
      ...(attr.class as {[className: string]: boolean}),
      "has-icon": this.hasIcon(),
      "has-clear-icon": this.hasclearicon && type != InputType.NUMBER,
      "hide-placeholder": !this.showPlaceholder(),
    };

    return (
      <div class="text-wrapper">
        {this.renderLabel()}
        <div>
          <input
            {...attr}
            type={type === InputType.PASSWORD && !this.passwordHidden ? InputType.TEXT : type}
            ref={(el) => (this.inputRef = el)}
          />
          {this.renderIcons()}
        </div>
        {this.renderMessage()}
      </div>
    );
  }

  private renderLabel(): HTMLLabelElement {
    if (!this.label) {
      return;
    }

    return (
      <label
        class={{
          "z-label": true,
          [`label-${this.labelState}`]: true,
          [`label-${this.status}`]: !!this.status,
          "has-icon": this.hasIcon(),
        }}
        id={`${this.htmlid}_label`}
        htmlFor={this.htmlid}
      >
        {this.label}
      </label>
    );
  }

  private renderIcons(): HTMLSpanElement {
    return (
      <span class="icons-wrapper">
        {this.renderResetIcon()}
        {this.renderIcon()}
      </span>
    );
  }

  private renderIcon(): HTMLButtonElement {
    if (this.type === InputType.PASSWORD) {
      return this.renderShowHidePassword();
    }

    if (!this.icon) {
      return;
    }

    return (
      <z-icon
        name={this.icon}
        class={{[this.size]: true, "input-icon": true}}
      />
    );
  }

  private renderResetIcon(): HTMLButtonElement {
    let hidden = false;
    if (!this.hasclearicon || !this.value || this.disabled || this.readonly || this.type == InputType.NUMBER) {
      hidden = true;
    }

    return (
      <button
        type="button"
        class={{"reset-icon": true, "input-icon": true, hidden}}
        aria-label="cancella il contenuto dell'input"
        onClick={() => {
          this.inputRef.value = "";
          this.emitInputChange("");
          this.inputRef.focus();
        }}
      >
        <z-icon
          name="multiply"
          class={this.size}
        />
      </button>
    );
  }

  private renderShowHidePassword(): HTMLButtonElement {
    return (
      <button
        type="button"
        class="input-icon toggle-password-icon"
        disabled={this.disabled}
        aria-label="mostra password"
        aria-pressed={!this.passwordHidden ? "true" : "false"}
        onClick={() => (this.passwordHidden = !this.passwordHidden)}
      >
        <z-icon
          name={this.passwordHidden ? "view-filled" : "view-off-filled"}
          class={this.size}
        />
      </button>
    );
  }

  private renderMessage(): HTMLZInputMessageElement {
    if (boolean(this.message) === false) {
      return;
    }

    return (
      <z-input-message
        html-id={`${this.htmlid}-message`}
        message={boolean(this.message) === true ? undefined : (this.message as string)}
        status={this.status}
        class={this.size}
        disabled={this.disabled}
      />
    );
  }

  /* END text/password/email/number */

  /* START textarea */

  private renderTextarea(): HTMLDivElement {
    const attributes = this.getTextAttributes();

    return (
      <Fragment>
        {this.renderLabel()}
        <div
          class={{
            ...(attributes.class as {[className: string]: boolean}),
            "textarea-wrapper": true,
            "readonly": !!attributes.readonly,
          }}
        >
          <textarea
            {...attributes}
            {...this.getTextAriaAttributes()}
            {...this.getFocusBlurAttributes()}
            class={{
              ...(attributes.class as {[className: string]: boolean}),
              "z-scrollbar": true,
              "hide-placeholder": !this.showPlaceholder(),
            }}
            aria-label={this.htmlAriaLabel || undefined}
          ></textarea>
        </div>
        {this.renderMessage()}
      </Fragment>
    );
  }

  /* END textarea */

  private handleCheck(ev: Event): void {
    if (this.type === InputType.CHECKBOX && this.indeterminate) {
      this.indeterminate = false;
    }

    this.checked = (ev.target as HTMLInputElement).checked;
    this.emitInputCheck(this.checked);
  }

  private getCheckboxAriaChecked(): "true" | "false" | "mixed" {
    if (this.indeterminate) {
      return "mixed";
    }

    return this.checked ? "true" : "false";
  }

  /* START checkbox */
  private renderCheckbox(): HTMLDivElement {
    const ariaRequired = this.required ? {"aria-required": "true"} : {};

    return (
      <div class="checkbox-wrapper">
        <input
          id={this.htmlid}
          type="checkbox"
          name={this.name}
          checked={this.indeterminate ? false : this.checked}
          disabled={this.disabled}
          readonly={this.readonly}
          required={this.required}
          onChange={this.handleCheck.bind(this)}
          value={this.value}
          aria-checked={this.getCheckboxAriaChecked()}
          {...ariaRequired}
          {...this.getAriaAttributes()}
          {...this.getFocusBlurAttributes()}
          ref={(el) => {
            this.inputRef = el;
            this.syncCheckboxIndeterminate();
          }}
        />

        <label
          htmlFor={this.htmlid}
          class={{
            "checkbox-label": true,
            "after": this.labelPosition === LabelPosition.RIGHT,
            "before": this.labelPosition === LabelPosition.LEFT,
          }}
        >
          <z-icon
            name={this.indeterminate ? "indeterminated-checkbox" : this.checked ? "checkbox-checked" : "checkbox"}
            class={this.size}
          />
          {this.label && <span innerHTML={this.label}></span>}
        </label>
      </div>
    );
  }

  /* END checkbox */

  /* START radio */
  private renderRadio(): HTMLDivElement {
    const ariaRequired = this.required ? {"aria-required": "true"} : {};

    return (
      <div class="radio-wrapper">
        <input
          id={this.htmlid}
          type="radio"
          name={this.name}
          checked={this.checked}
          disabled={this.disabled}
          readonly={this.readonly}
          required={this.required}
          onChange={this.handleCheck.bind(this)}
          value={this.value}
          {...this.getAriaAttributes()}
          {...this.getFocusBlurAttributes()}
          {...ariaRequired}
        />

        <label
          htmlFor={this.htmlid}
          class={{
            "radio-label": true,
            "after": this.labelPosition === LabelPosition.RIGHT,
            "before": this.labelPosition === LabelPosition.LEFT,
          }}
        >
          <z-icon
            name={this.checked ? "radio-button-checked" : "radio-button"}
            class={this.size}
          />
          {this.label && <span innerHTML={this.label} />}
        </label>
      </div>
    );
  }
  /* END radio */

  render(): HTMLInputElement | HTMLDivElement {
    switch (this.type) {
      case InputType.TEXTAREA:
        return this.renderTextarea();
      case InputType.CHECKBOX:
        return this.renderCheckbox();
      case InputType.RADIO:
        return this.renderRadio();
      case InputType.TEXT:
      default:
        return this.renderInputText(this.type);
    }
  }
}
