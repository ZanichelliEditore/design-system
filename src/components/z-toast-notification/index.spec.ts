import {newSpecPage} from "@stencil/core/testing";
import {ZToastNotification} from "./index";

describe("Suite test ZToastNotification", () => {
  it("Test render ZToastNotification vuoto", async () => {
    const page = await newSpecPage({
      components: [ZToastNotification],
      html: `<z-toast-notification is-draggable="false" auto-close="300"></z-toast-notification>`,
    });

    expect(page.root).toEqualHtml(`
      <z-toast-notification is-draggable="false" style="--percentuale: 0%;" auto-close="300">
        <mock:shadow-root>
          <div class="toast-notification-container">
            <div class="toast-notification-content">
              <div class="toast-notification-text">
                <span class="message">
                  <slot name="message"></slot>
                </span>
              </div>
              <div class="button-container" hidden>
                <slot name="button"></slot>
              </div>
            </div>
          </div>
        </mock:shadow-root>
      </z-toast-notification>
    `);
  });

  it("Test render ZToastNotification con props e closeButton", async () => {
    const page = await newSpecPage({
      components: [ZToastNotification],
      html: `<z-toast-notification
        heading="Titolo"
        type="dark"
        message="descrizione della notifica"
        is-draggable="false"
        close-button="true"
        transition="slide-in-down"
        draggable-percentage="10"
      ></z-toast-notification>`,
    });

    expect(page.root).toEqualHtml(`
      <z-toast-notification
        class="slide-in-down dark"
        close-button="true"
        draggable-percentage="10"
        heading="Titolo"
        message="descrizione della notifica"
        transition="slide-in-down"
        type="dark"
        is-draggable="false"
        style="--percentuale: 0%;"
      >
        <mock:shadow-root>
          <div class="toast-notification-container">
            <div class="toast-notification-content">
              <div class="toast-notification-text">
                <span class="title">
                  Titolo
                </span>
                <span class="message">
                  <slot name="message">
                    <span>
                      descrizione della notifica
                    </span>
                  </slot>
                </span>
              </div>
              <div class="button-container" hidden>
                <slot name="button"></slot>
              </div>
            </div>
            <button class="close-button" aria-label="Chiudi notifica">
              <z-icon name="multiply-circled"></z-icon>
            </button>
          </div>
        </mock:shadow-root>
      </z-toast-notification>
    `);
  });

  it("Test render ZToastNotification con props e slot", async () => {
    const page = await newSpecPage({
      components: [ZToastNotification],
      html: `<z-toast-notification
        heading="Titolo"
        type="dark"
        message="descrizione della notifica"
        close-button="true"
        transition="slide-in-down"
        is-draggable="false"
        draggable-percentage="10"
      >
        <z-button slot="button">button</z-button>
      </z-toast-notification>`,
    });

    expect(page.root).toEqualHtml(`
      <z-toast-notification
        class="slide-in-down dark"
        close-button="true"
        draggable-percentage="10"
        heading="Titolo"
        message="descrizione della notifica"
        transition="slide-in-down"
        type="dark"
        is-draggable="false"
        style="--percentuale: 0%;"
      >
        <mock:shadow-root>
          <div class="toast-notification-container">
            <div class="toast-notification-content">
              <div class="toast-notification-text">
                <span class="title">
                  Titolo
                </span>
                <span class="message">
                  <slot name="message">
                    <span>
                      descrizione della notifica
                    </span>
                  </slot>
                </span>
              </div>
              <div class="button-container">
                <slot name="button"></slot>
              </div>
            </div>
            <button class="close-button" aria-label="Chiudi notifica">
              <z-icon name="multiply-circled"></z-icon>
            </button>
          </div>
        </mock:shadow-root>
        <z-button slot="button">
          button
        </z-button>
      </z-toast-notification>
    `);
  });
});
