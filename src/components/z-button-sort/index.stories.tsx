import {h} from "@stencil/core";
import type {Meta, StoryObj} from "@stencil/storybook-plugin";
import type {ZButtonSort} from "./index";

const StoryMeta = {
  title: "ZButtonSort",
  component: "z-button-sort",
  args: {
    label: "sort",
    counter: 3,
    descLabel: "label DESC",
    sortLabelAsc: "1-9",
    sortLabelDesc: "9-1",
    isSelected: true,
    sortAsc: true,
  },
  render: (args) => <z-button-sort {...args}></z-button-sort>,
} satisfies Meta<ZButtonSort>;

export default StoryMeta;

type Story = StoryObj<ZButtonSort>;

export const Default = {} satisfies Story;

export const Ellipsis = {
  args: {
    label: "Testo molto lungo lungo lungo lunghissimo lunghissimo lunghissimo ancora di più",
  },
} satisfies Story;
