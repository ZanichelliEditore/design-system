import {newSpecPage} from "@stencil/core/testing";
import {ZOffcanvas} from "./index";

describe("Suite test ZOffcanvas", () => {
  it("Should render default ZOffcanvas", async () => {
    const page = await newSpecPage({
      components: [ZOffcanvas],
      html: `<z-offcanvas open>
        <div slot="canvasContent"></div>
      </z-offcanvas>`,
    });

    expect(page.root).toEqualHtml(`
			<z-offcanvas open transition-direction="left" variant="pushcontent">
				<div class="canvas-container">
					<div class="canvas-content z-scrollbar" tabindex="-1">
						<div slot="canvasContent"></div>
					</div>
        </div>
      </z-offcanvas>
    `);
  });

  it("Should render overlay variant", async () => {
    const page = await newSpecPage({
      components: [ZOffcanvas],
      html: `<z-offcanvas open variant="overlay">
        <div slot="canvasContent"></div>
      </z-offcanvas>`,
    });

    expect(page.root).toEqualHtml(`
			<z-offcanvas open transition-direction="left" variant="overlay" aria-modal="true" role="dialog">
				<div class="canvas-container">
					<div class="canvas-content z-scrollbar" tabindex="-1">
						<div slot="canvasContent"></div>
					</div>
        </div>
        <div class="backdrop"></div>
      </z-offcanvas>
    `);
  });

  it("Should force overlay presence when 'transition-direction' is set to 'up'", async () => {
    const page = await newSpecPage({
      components: [ZOffcanvas],
      html: `<z-offcanvas open variant="pushcontent" transition-direction="up">
        <div slot="canvasContent"></div>
      </z-offcanvas>`,
    });

    expect(page.root).toEqualHtml(`
			<z-offcanvas open transition-direction="up" variant="pushcontent">
				<div class="canvas-container">
					<div class="canvas-content z-scrollbar" tabindex="-1">
						<div slot="canvasContent"></div>
					</div>
        </div>
        <div class="backdrop"></div>
      </z-offcanvas>
    `);
  });

  it("Should close the overlay variant offcanvas when Escape key is pressed", async () => {
    const page = await newSpecPage({
      components: [ZOffcanvas],
      html: `<z-offcanvas open variant="overlay">
        <div slot="canvasContent"></div>
      </z-offcanvas>`,
    });

    const offcanvas = page.root as HTMLZOffcanvasElement;

    // Ensure it starts open
    expect(offcanvas.open).toBe(true);

    const event = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
    });

    document.dispatchEvent(event);

    await page.waitForChanges();

    // After Escape, open should be false
    expect(offcanvas.open).toBe(false);
  });
});
