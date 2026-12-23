import {Component, ComponentInterface, Event, EventEmitter, Host, Prop, h} from "@stencil/core";
import {NotificationType} from "../../beans";

/**
 * Notification bar component.
 * @slot - The text of the notification.
 */
@Component({
  tag: "z-notification",
  styleUrl: "styles.css",
  shadow: true,
})
export class ZNotification implements ComponentInterface {
  /** Name of the icon on the left of the content */
  @Prop()
  contentIconName?: string;

  /** Action button text */
  @Prop()
  actionText?: string;

  /** Alert variant type */
  @Prop({reflect: true})
  type: NotificationType;

  /** Enable close icon */
  @Prop()
  showClose?: boolean = false;

  /**
   * Enable shadow.
   * @deprecated shadow is available only for the `sticky` version of the notification.
   */
  @Prop({reflect: true})
  showShadow?: boolean = false;

  /** Enable sticky notification bar. */
  @Prop({reflect: true})
  sticky?: boolean = false;

  /** Border position */
  @Prop({reflect: true})
  borderPosition?: "top" | "bottom" = "bottom";

  /** Call to action clicked */
  @Event()
  notificationAction: EventEmitter;

  private handleActionButtonClick(e: MouseEvent): void {
    e.preventDefault();
    this.notificationAction.emit();
  }

  /** Close button clicked */
  @Event()
  notificationClose: EventEmitter;

  private handleCloseButtonClick(e: MouseEvent): void {
    e.preventDefault();
    this.notificationClose.emit();
  }

  constructor() {
    this.handleActionButtonClick = this.handleActionButtonClick.bind(this);
    this.handleCloseButtonClick = this.handleCloseButtonClick.bind(this);
  }

  render(): HTMLZNotificationElement {
    return (
      <Host>
        <div class="main-container">
          {this.contentIconName && (
            <z-icon
              class="status-icon"
              name={this.contentIconName}
              width={16}
              height={16}
            />
          )}
          <div class="content-container">
            <div class="content-text">
              <slot></slot>
            </div>
            {!!this.actionText?.trim() && (
              <button
                class="action-button"
                type="button"
                onClick={this.handleActionButtonClick}
              >
                {this.actionText}
              </button>
            )}
          </div>
          {this.showClose && (
            <button
              class="close-button"
              type="button"
              onClick={this.handleCloseButtonClick}
            >
              <z-icon
                name="multiply-circle"
                width={16}
                height={16}
              />
            </button>
          )}
        </div>
      </Host>
    );
  }
}
