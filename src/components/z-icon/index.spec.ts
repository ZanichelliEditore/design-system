import {newSpecPage} from "@stencil/core/testing";

import {ICONS} from "../../constants/iconset";
import {ZIcon} from "./index";

describe("Suite test ZIcon", () => {
  it("Test render ZIcon con path", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon name="download" icon-id="zicon"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon name="download" icon-id="zicon" aria-hidden="true">
        <mock:shadow-root>
          <svg viewBox="0 0 1000 1000" id="zicon" aria-hidden="true">
            <path d="${ICONS["download"]}"></path>
          </svg>
        </mock:shadow-root>
      </z-icon>
    `);
  });

  it("Test render ZIcon con path con dimensioni", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon name="download" icon-id="zicon" width="10" height="10"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon name="download" icon-id="zicon" width="10" height="10" aria-hidden="true">
        <mock:shadow-root>
          <svg viewBox="0 0 1000 1000" width="10" height="10" id="zicon" aria-hidden="true">
            <path d="${ICONS["download"]}"></path>
          </svg>
        </mock:shadow-root>
      </z-icon>
    `);
  });

  it("Test render ZIcon con polygon", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon name="chevron-down" icon-id="zicon"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon name="chevron-down" icon-id="zicon" aria-hidden="true">
        <mock:shadow-root>
          <svg viewBox="0 0 1000 1000" id="zicon" aria-hidden="true">
            <path d="${ICONS["chevron-down"]}"></path>
          </svg>
        </mock:shadow-root>
      </z-icon>
    `);
  });

  it("Test render ZIcon con polygon con dimensioni pixels", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon name="chevron-down" icon-id="zicon" width="10" height="10"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon name="chevron-down" icon-id="zicon" width="10" height="10" aria-hidden="true">
        <mock:shadow-root>
          <svg viewBox="0 0 1000 1000" width="10" height="10" id="zicon" aria-hidden="true">
            <path d="${ICONS["chevron-down"]}"></path>
          </svg>
        </mock:shadow-root>
      </z-icon>
    `);
  });

  it("Test render ZIcon con polygon con dimensioni rem", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon name="chevron-down" icon-id="zicon" width="2rem" height="2rem"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon name="chevron-down" icon-id="zicon" width="2rem" height="2rem" aria-hidden="true">
        <mock:shadow-root>
          <svg viewBox="0 0 1000 1000" width="2rem" height="2rem" id="zicon" aria-hidden="true">
            <path d="${ICONS["chevron-down"]}"></path>
          </svg>
        </mock:shadow-root>
      </z-icon>
    `);
  });

  it("Test render ZIcon con fill", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon name="atom" fill="color-primary01"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon name="atom" fill="color-primary01" aria-hidden="true">
        <mock:shadow-root>
          <svg fill="var(--color-primary01)" viewBox="0 0 1000 1000" aria-hidden="true">
            <path d="${ICONS["atom"]}"></path>
          </svg>
        </mock:shadow-root>
      </z-icon>
    `);
  });

  it("Test render ZIcon con indicatore colore", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon indicator-color="#CCAA00" name="bg-color"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon indicator-color="#CCAA00" name="bg-color" aria-hidden="true">
        <mock:shadow-root>
          <div class="icon-wrapper">
            <svg class="color-indicator" viewBox="0 0 1000 1000" fill="#CCAA00" aria-hidden="true">
              <path d="${ICONS["picker-color"]}"></path>
            </svg>
            <svg viewBox="0 0 1000 1000" aria-hidden="true">
              <path d="${ICONS["bg-color"]}"></path>
            </svg>
          </div>
        </mock:shadow-root>
      </z-icon>
    `);
  });

  it("Test render ZIcon con indicatore colore trasparente", async () => {
    const page = await newSpecPage({
      components: [ZIcon],
      html: `<z-icon indicator-color="transparent" name="bg-color"></z-icon>`,
    });
    expect(page.root).toEqualHtml(`
      <z-icon indicator-color="transparent" name="bg-color" aria-hidden="true">
        <mock:shadow-root>
          <svg viewBox="0 0 1000 1000" aria-hidden="true">
            <path d="${ICONS["bg-color-transparent"]}"></path>
          </svg>
        </mock:shadow-root>
      </z-icon>
    `);
  });
});
