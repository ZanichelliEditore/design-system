import {Component, ComponentInterface, Event, EventEmitter, Prop, State, h} from "@stencil/core";
import {Breakpoints} from "../../constants/breakpoints";

@Component({
  tag: "z-button-sort",
  styleUrl: "styles.css",
  shadow: true,
})
export class ZButtonSort implements ComponentInterface {
  /** id, should be unique */
  @Prop()
  buttonId: string;

  /** label content (ascending) */
  @Prop()
  label: string;

  /** label content (descending) */
  @Prop()
  descLabel?: string;

  /** occurrences counter (optional) */
  @Prop()
  counter?: number;

  /** sort label content (ascending) (optional) */
  @Prop()
  sortLabelAsc?: string = "A-Z";

  /** sort label content (descending) (optional) */
  @Prop()
  sortLabelDesc?: string = "Z-A";

  /** selected flag (optional) */
  @Prop({mutable: true})
  isSelected?: boolean = false;

  /** sortable flag (optional) */
  @Prop({mutable: true})
  sortAsc?: boolean = true;

  @State()
  allowTooltip = false;

  private ellipsis?: HTMLSpanElement;

  /** sorting direction click event, returns `buttonId` and `sortAsc` */
  @Event()
  buttonSortClick: EventEmitter;

  private emitButtonSortClick(): void {
    if (!this.isSelected) {
      this.isSelected = true;
    } else {
      this.sortAsc = !this.sortAsc;
    }
    this.buttonSortClick.emit({
      buttonId: this.buttonId,
      sortAsc: this.sortAsc,
    });
  }

  componentDidLoad(): void {
    if (this.elementHasEllipsis() && window.innerWidth > Breakpoints.TABLET) {
      this.allowTooltip = true;
    }
  }

  private setButtonTitle(): string {
    return this.allowTooltip ? `${this.sortAsc ? this.label : this.descLabel}` : "";
  }

  private elementHasEllipsis(): boolean {
    return this.ellipsis.offsetWidth < this.ellipsis.scrollWidth;
  }

  render(): HTMLButtonElement {
    return (
      <button
        title={this.setButtonTitle()}
        id={this.buttonId}
        class={{selected: this.isSelected}}
        onClick={() => this.emitButtonSortClick()}
      >
        <span
          ref={(el) => (this.ellipsis = el as HTMLSpanElement)}
          class="ellipsis"
        >
          {!this.sortAsc && this.descLabel ? this.descLabel : this.label}
        </span>
        <span class="counter">{this.counter && ` (${this.counter})`}</span>
        <span class="sort">{this.sortAsc ? this.sortLabelAsc : this.sortLabelDesc}</span>
        <z-icon
          name="caret-up-down"
          width={16}
          height={16}
        />
      </button>
    );
  }
}
