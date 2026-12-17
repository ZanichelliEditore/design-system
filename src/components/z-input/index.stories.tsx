import {h} from "@stencil/core";
import type {Meta, StoryObj} from "@stencil/storybook-plugin";
import {expect, fn, waitFor} from "storybook/test";
import {ControlSize, InputStatus, InputType, LabelPosition} from "../../beans";
import type {JSX} from "../../components";
import {ICONS} from "../../constants/iconset.js";
import {eventWithDetail} from "../../utils/storybook-utils";
import "./index.stories.css";

const StoryMeta = {
  title: "ZInput",
  component: "z-input",
  argTypes: {
    type: {
      control: {type: "inline-radio"},
      options: Object.values(InputType),
    },
    icon: {
      control: {type: "select"},
      options: Object.keys(ICONS),
    },
    message: {
      control: "text",
    },
    labelPosition: {
      control: {type: "inline-radio"},
      options: Object.values(LabelPosition),
    },
    size: {
      control: {type: "inline-radio"},
      options: Object.values(ControlSize),
    },
    status: {
      control: {type: "select"},
      options: Object.values(InputStatus),
    },
  },
  args: {
    type: InputType.TEXT,
    label: "Input label",
    labelPosition: LabelPosition.RIGHT,
    placeholder: "Placeholder",
    size: ControlSize.BIG,
    message: "Helper text",
    disabled: false,
    readonly: false,
    required: false,
    checked: false,
    indeterminate: false,
    hasclearicon: true,
    htmlid: "input-id",
    onInputChange: fn(),
    onInputCheck: fn(),
  },
  render: (args) => <z-input {...args} />,
} satisfies Meta<JSX.ZInput>;

export default StoryMeta;

type Story = StoryObj<JSX.ZInput>;

export const Default = {} satisfies Story;

const writableInputs = [
  InputType.TEXT,
  InputType.PASSWORD,
  InputType.NUMBER,
  InputType.EMAIL,
  InputType.TEL,
  InputType.URL,
  InputType.SEARCH,
  InputType.TEXTAREA,
];
const sizes = Object.values(ControlSize);
const valuesByType = {
  [InputType.TEXT]: "Input value",
  [InputType.PASSWORD]: "password",
  [InputType.NUMBER]: "1",
  [InputType.EMAIL]: "name@example.com",
  [InputType.TEL]: "0123456789",
  [InputType.URL]: "https://example.com",
  [InputType.SEARCH]: "Search value",
  [InputType.TEXTAREA]: "Textarea value",
};

export const TextTypesAndSizes = {
  parameters: {
    controls: {disable: true},
  },
  render: () => (
    <table class="z-input-matrix">
      <thead>
        <tr>
          <th scope="col">Type / Size</th>
          {sizes.map((size) => (
            <th scope="col">{size}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {writableInputs.map((type) => (
          <tr>
            <th scope="row">{type}</th>
            {sizes.map((size) => (
              <td>
                <z-input
                  type={type}
                  size={size}
                  htmlid={`${type}-${size}`}
                  label="Input label"
                  value={valuesByType[type]}
                  message={`${type} helper text`}
                />
              </td>
            ))}
          </tr>
        ))}
        {[InputType.TEXT, InputType.TEXTAREA].map((type) => (
          <tr>
            <th scope="row">{type} - empty, no message</th>
            {sizes.map((size) => (
              <td>
                <z-input
                  type={type}
                  size={size}
                  htmlid={`${type}-${size}-empty`}
                  label="Input label"
                  placeholder="Placeholder"
                  message={false}
                />
              </td>
            ))}
          </tr>
        ))}
        <tr>
          <th scope="row">text - no clear icon</th>
          {sizes.map((size) => (
            <td>
              <z-input
                size={size}
                htmlid={`no-clear-${size}`}
                label="Input label"
                value="Input value"
                hasclearicon={false}
                message={false}
              />
            </td>
          ))}
        </tr>
        <tr>
          <th scope="row">icon</th>
          {sizes.map((size) => (
            <td>
              <z-input
                size={size}
                htmlid={`icon-${size}`}
                label="Input label"
                value="Input value"
                icon="left-magnifying-glass"
                message={false}
              />
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  ),
} satisfies Story;

const visualStates = ["default", "hover", "focus", "readonly", "disabled"] as const;
const statuses = [undefined, ...Object.values(InputStatus)];
const textTypes = [InputType.TEXT, InputType.TEXTAREA];

export const TextStatesAndStatuses = {
  parameters: {
    controls: {disable: true},
    pseudo: {
      hover: ['[data-state="hover"] input', '[data-state="hover"] .textarea-wrapper'],
      focus: ['[data-state="focus"] input', '[data-state="focus"] .textarea-wrapper'],
      focusVisible: '[data-state="focus"] input',
      focusWithin: '[data-state="focus"] .textarea-wrapper',
    },
  },
  render: () => (
    <table class="z-input-matrix">
      <thead>
        <tr>
          <th scope="col">Status / State</th>
          {visualStates.map((state) => (
            <th scope="col">{state}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {textTypes.map((type) =>
          statuses.map((status) => (
            <tr>
              <th scope="row">
                {type} / {status ?? "default"}
              </th>
              {visualStates.map((state) => (
                <td data-state={state}>
                  <z-input
                    type={type}
                    htmlid={`${type}-${status ?? "default"}-${state}`}
                    label="Input label"
                    value="Input value"
                    status={status}
                    message={status ? `${status} message` : "Helper text"}
                    readonly={state === "readonly"}
                    disabled={state === "disabled"}
                  />
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  ),
} satisfies Story;

const selectionStates = ["unchecked", "hover", "focus", "checked", "indeterminate", "disabled", "label-left"] as const;

export const SelectionControls = {
  parameters: {
    controls: {disable: true},
    pseudo: {
      hover: ['[data-state="hover"] .checkbox-wrapper', '[data-state="hover"] .radio-wrapper'],
      focus: '[data-state="focus"] input',
      focusVisible: '[data-state="focus"] input',
    },
  },
  render: () => (
    <table class="z-input-matrix selection-controls">
      <thead>
        <tr>
          <th scope="col">Control / Size</th>
          {selectionStates.map((state) => (
            <th scope="col">{state}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {[InputType.CHECKBOX, InputType.RADIO].flatMap((type) =>
          sizes.map((size) => (
            <tr>
              <th scope="row">
                {type} / {size}
              </th>
              {selectionStates.map((state) => (
                <td data-state={state}>
                  {type === InputType.RADIO && state === "indeterminate" ? (
                    "N/A"
                  ) : (
                    <z-input
                      type={type}
                      size={size}
                      htmlid={`${type}-${size}-${state}`}
                      name={`${type}-${size}`}
                      label="Option"
                      checked={state === "checked"}
                      indeterminate={type === InputType.CHECKBOX && state === "indeterminate"}
                      disabled={state === "disabled"}
                      labelPosition={state === "label-left" ? LabelPosition.LEFT : LabelPosition.RIGHT}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  ),
} satisfies Story;

/* --- INTERACTION TESTS --- */

export const TextInputInteractions = {
  tags: ["!dev", "!autodocs"], // Exclude the story from the sidebar and docs
  parameters: {
    chromatic: {disableSnapshot: true},
    controls: {disable: true},
  },
  args: {
    label: "Text input",
    htmlid: "interactive-input",
    value: "",
    message: false,
    pattern: "[a-z]{5}",
  },
  play: async ({args, canvas, canvasElement, userEvent}) => {
    const input = await canvas.findByRole("textbox", {name: "Text input"});
    const component = canvasElement.querySelector<HTMLZInputElement>("z-input");

    await userEvent.type(input, "hell");
    await expect(args.onInputChange).toHaveBeenLastCalledWith(
      eventWithDetail({value: "hell", validity: expect.objectContaining({valid: false, patternMismatch: true})})
    );
    await userEvent.type(input, "o");

    await waitFor(async () => {
      await expect(component.value).toBe("hello");
      await expect(input).toHaveValue("hello");
    });
    for (const [index, value] of ["h", "he", "hel", "hell", "hello"].entries()) {
      await expect(args.onInputChange).toHaveBeenNthCalledWith(index + 1, eventWithDetail({value}));
    }
    await expect(args.onInputChange).toHaveBeenLastCalledWith(
      eventWithDetail({value: "hello", validity: expect.objectContaining({valid: true})})
    );

    await userEvent.click(await canvas.findByRole("button", {name: "cancella il contenuto dell'input"}));

    await waitFor(async () => {
      await expect(component.value).toBe("");
      await expect(input).toHaveValue("");
      await expect(input).toHaveFocus();
    });
    await expect(args.onInputChange).toHaveBeenLastCalledWith(eventWithDetail({value: ""}));
  },
} satisfies Story;

export const AccessibilityAttributes = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    chromatic: {disableSnapshot: true},
    controls: {disable: true},
  },
  render: () => (
    <div class="z-input-interactions">
      <z-input
        htmlid="required-text"
        label="Required text"
        status={InputStatus.ERROR}
        message="Error message"
        required
      />
      <z-input
        type={InputType.TEXTAREA}
        htmlid="required-textarea"
        label="Required textarea"
        message={false}
        required
      />
      <z-input
        type={InputType.CHECKBOX}
        htmlid="required-checkbox"
        label="Required checkbox"
        required
      />
      <z-input
        type={InputType.RADIO}
        htmlid="required-radio"
        label="Required radio"
        required
      />
    </div>
  ),
  play: async ({canvas, canvasElement}) => {
    const text = await canvas.findByLabelText("Required text");
    const textarea = await canvas.findByLabelText("Required textarea");
    const checkbox = await canvas.findByLabelText("Required checkbox");
    const radio = await canvas.findByLabelText("Required radio");

    for (const input of [text, textarea, checkbox, radio]) {
      await expect(input).toBeRequired();
      await expect(input).toHaveAttribute("aria-required", "true");
    }
    await expect(text).toHaveAttribute("aria-invalid", "true");
    await expect(text).toHaveAttribute("aria-describedby", "required-text-message");
    await expect(canvasElement.querySelector("#required-text-message")).toBeInTheDocument();

    await expect(textarea).not.toHaveAttribute("aria-invalid");
    await expect(textarea).not.toHaveAttribute("aria-describedby");
    await expect(canvasElement.querySelector("#required-textarea-message")).not.toBeInTheDocument();
  },
} satisfies Story;

export const PasswordInteractions = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    chromatic: {disableSnapshot: true},
    controls: {disable: true},
  },
  args: {
    type: InputType.PASSWORD,
    label: "Password",
    htmlid: "interactive-password",
    value: "secret",
    message: false,
  },
  play: async ({canvas, canvasElement, userEvent}) => {
    const input = await canvas.findByLabelText("Password");
    const toggle = canvasElement.querySelector<HTMLButtonElement>(".toggle-password-icon");

    await expect(input).toHaveAttribute("type", "password");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(toggle);
    await waitFor(async () => {
      await expect(input).toHaveAttribute("type", "text");
      await expect(toggle).toHaveAttribute("aria-pressed", "true");
    });

    await userEvent.click(toggle);
    await waitFor(async () => {
      await expect(input).toHaveAttribute("type", "password");
      await expect(toggle).toHaveAttribute("aria-pressed", "false");
    });
  },
} satisfies Story;

export const RadioAndCheckboxInteractions = {
  tags: ["!dev", "!autodocs"],
  parameters: {
    chromatic: {disableSnapshot: true},
    controls: {disable: true},
  },
  render: (args) => (
    <div class="z-input-interactions">
      <z-input
        type={InputType.CHECKBOX}
        htmlid="interactive-checkbox"
        label="Checkbox"
        onInputCheck={args.onInputCheck}
      />
      <z-input
        type={InputType.CHECKBOX}
        htmlid="indeterminate-checkbox"
        label="Indeterminate checkbox"
        indeterminate
        onInputCheck={args.onInputCheck}
      />
      <z-input
        type={InputType.RADIO}
        htmlid="interactive-radio-one"
        name="interactive-radio"
        label="First radio"
        onInputCheck={args.onInputCheck}
      />
      <z-input
        type={InputType.RADIO}
        htmlid="interactive-radio-two"
        name="interactive-radio"
        label="Second radio"
        onInputCheck={args.onInputCheck}
      />
    </div>
  ),
  play: async ({args, canvas, userEvent}) => {
    const checkbox = await canvas.findByLabelText<HTMLInputElement>("Checkbox");
    const indeterminateCheckbox = await canvas.findByLabelText<HTMLInputElement>("Indeterminate checkbox");
    const firstRadio = await canvas.findByLabelText<HTMLInputElement>("First radio");
    const secondRadio = await canvas.findByLabelText<HTMLInputElement>("Second radio");
    const checkboxComponent = checkbox.closest("z-input");
    const indeterminateComponent = indeterminateCheckbox.closest("z-input");
    const firstRadioComponent = firstRadio.closest("z-input");
    const secondRadioComponent = secondRadio.closest("z-input");

    await userEvent.click(checkbox.labels[0]);
    await waitFor(async () => {
      await expect(checkbox).toBeChecked();
      await expect(checkboxComponent.isChecked()).resolves.toBe(true);
    });

    await userEvent.click(checkbox.labels[0]);
    await waitFor(async () => {
      await expect(checkbox).not.toBeChecked();
      await expect(checkboxComponent.isChecked()).resolves.toBe(false);
    });
    await expect(args.onInputCheck).toHaveBeenCalledTimes(2);
    await expect(args.onInputCheck).toHaveBeenNthCalledWith(
      1,
      eventWithDetail({id: "interactive-checkbox", checked: true})
    );
    await expect(args.onInputCheck).toHaveBeenNthCalledWith(
      2,
      eventWithDetail({id: "interactive-checkbox", checked: false})
    );

    await userEvent.click(firstRadio.labels[0]);
    await waitFor(async () => {
      await expect(firstRadio).toBeChecked();
      await expect(firstRadioComponent.isChecked()).resolves.toBe(true);
    });

    await userEvent.click(secondRadio.labels[0]);
    await waitFor(async () => {
      await expect(firstRadio).not.toBeChecked();
      await expect(secondRadio).toBeChecked();
      await expect(firstRadioComponent.isChecked()).resolves.toBe(false);
      await expect(secondRadioComponent.isChecked()).resolves.toBe(true);
    });
    await expect(args.onInputCheck).toHaveBeenLastCalledWith(
      eventWithDetail({id: "interactive-radio-two", checked: true})
    );

    await expect(indeterminateCheckbox).toBePartiallyChecked();
    await expect(indeterminateCheckbox).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(indeterminateCheckbox.labels[0]);
    await waitFor(async () => {
      await expect(indeterminateCheckbox).toBeChecked();
      await expect(indeterminateCheckbox).not.toBePartiallyChecked();
      await expect(indeterminateCheckbox).toHaveAttribute("aria-checked", "true");
      await expect(indeterminateComponent.isChecked()).resolves.toBe(true);
    });
    await expect(args.onInputCheck).toHaveBeenLastCalledWith(
      eventWithDetail({id: "indeterminate-checkbox", checked: true})
    );
  },
} satisfies Story;
