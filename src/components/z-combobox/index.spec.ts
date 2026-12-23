import {newSpecPage} from "@stencil/core/testing";
import {ZCombobox} from "./index";

describe("Suite test ZCombobox", () => {
  it("test", async () => {});

  it("Test render ZCombobox - closed", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox items='[]' input-id="combobox"></z-combobox>`,
    });
    expect(page.root).toEqualHtml(`
        <z-combobox items='[]' input-id="combobox">
          <mock:shadow-root>
            <div data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="false" aria-activedescendant="" class="header" role="combobox" tabindex="0">
              <span class="body-3"><span></span></span>
                <z-icon class="big" name="caret-down" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-multiselectable="true" aria-owns="" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation"></ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - without items prop", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox"></z-combobox>`,
    });
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox">
          <mock:shadow-root>
            <div data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="false" aria-activedescendant="" class="header" role="combobox" tabindex="0">
              <span class="body-3"><span></span></span>
                <z-icon class="big" name="caret-down" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-multiselectable="true" aria-owns="" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation"></ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - disabled", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox items='[]' input-id="combobox" disabled='true'></z-combobox>`,
    });
    expect(page.root).toEqualHtml(`
        <z-combobox disabled='' items='[]' input-id="combobox">
          <mock:shadow-root>
            <div class="disabled" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="false" aria-activedescendant="" class="header" role="combobox" tabindex="0">
              <span class="body-3"><span></span></span>
                <z-icon class="big" name="caret-down" />
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - closed with attributes", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox items='[]' input-id="combobox" label="label" is-fixed></z-combobox>`,
    });
    expect(page.root).toEqualHtml(`
        <z-combobox items='[]' input-id="combobox" label="label" is-fixed>
          <mock:shadow-root>
            <div class="fixed" id="combobox" data-action="combo-combobox">
              <div aria-controls="combobox_list" aria-expanded="false" aria-activedescendant="" class="header" role="combobox" tabindex="0">
                <span class="body-3" >
                  label
                  <span></span>
                </span>
                <z-icon class="big" name="caret-down" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="label" aria-multiselectable="true" aria-owns="" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation"></ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - closed with attributes and selected item", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]' input-id="combobox" label="label"></z-combobox>`,
    });
    expect(page.root).toEqualHtml(`
        <z-combobox items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]' input-id="combobox" label="label">
          <mock:shadow-root>
            <div data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="false" aria-activedescendant="" aria-label="label: 1 elemento selezionato" class="header" role="combobox" tabindex="0">
                <span class="body-3">
                  label
                  <span>(1)</span>
                </span>
                <z-icon class="big" name="caret-down" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="label" aria-multiselectable="true" aria-owns="combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="false" aria-label="primo elemento">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="option" aria-selected="true" aria-label="secondo elemento">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open without items", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox items='[]' input-id="combobox" no-results-label='non ci sono risultati'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox items='[]' input-id="combobox" no-results-label='non ci sono risultati'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="true" aria-activedescendant="" class="header" role="combobox" tabindex="0">
             <span class="body-3"><span></span></span>
                <z-icon class="big" name="caret-up" ></z-icon>
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-multiselectable="true" role="listbox" id="combobox_list" aria-owns="">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation"></ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with items", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="true" aria-activedescendant="" aria-label="combo: 1 elemento selezionato" class="header" role="combobox" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="false" aria-label="primo elemento">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="option" aria-selected="true" aria-label="secondo elemento">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with search input", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" has-search=true search-label="cerca" search-placeholder="placeholder" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" has-search=true search-label="cerca" search-placeholder="placeholder" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="open-combo-data" aria-expanded="true" aria-label="combo: 1 elemento selezionato" class="header" role="button" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <z-input html-aria-activedescendant="" html-aria-autocomplete="list" html-aria-controls="combobox_list" html-aria-expanded="true" htmlid="combobox_search" label="cerca" placeholder="placeholder" role="combobox" size="big" type="text"></z-input>
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="false" aria-label="primo elemento">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="option" aria-selected="true" aria-label="secondo elemento">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with search input and results", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" has-search=true search-label="cerca" search-placeholder="placeholder" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    page.rootInstance.searchValue = "primo";
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" has-search=true search-label="cerca" search-placeholder="placeholder" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="open-combo-data" aria-expanded="true" aria-label="combo: 1 elemento selezionato" class="header" role="button" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <z-input html-aria-activedescendant="" html-aria-autocomplete="list" html-aria-controls="combobox_list" html-aria-expanded="true" htmlid="combobox_search" label="cerca" placeholder="placeholder" role="combobox" size="big" type="text" value="primo"></z-input>
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div class="search" role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="false" aria-label="primo elemento">
                            <span aria-hidden="true"><strong>primo</strong> elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with search input, with empty result", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" has-search=true search-label="cerca" search-placeholder="placeholder" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]' no-results-label='non ci sono risultati'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    page.rootInstance.searchValue = "prova";
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" has-search=true search-label="cerca" search-placeholder="placeholder" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]' no-results-label='non ci sono risultati'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="open-combo-data" aria-expanded="true" aria-label="combo: 1 elemento selezionato" class="header" role="button" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <z-input html-aria-activedescendant="" html-aria-autocomplete="list" html-aria-controls="combobox_list" html-aria-expanded="true" htmlid="combobox_search" label="cerca" placeholder="placeholder" role="combobox" size="big" type="text" value="prova"></z-input>
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div class="search" role="presentation" tabindex="-1">
                  <div class="no-results"><span>non ci sono risultati</span></div>
                </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with check all", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="true" aria-activedescendant="" aria-label="combo: 1 elemento selezionato" class="header" role="combobox" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-check-all combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" dividercolor="gray800" htmltabindex="-1" role="presentation" size="large" class="check-all-wrapper">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="indeterminated-checkbox" class=""></z-icon>
                          <span id="combobox-check-all" role="option" aria-selected="false">CHECK</span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="false" aria-label="primo elemento">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="option" aria-selected="true" aria-label="secondo elemento">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with uncheck all", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":true},{"id":"item_2","name":"secondo elemento","checked":true}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":true},{"id":"item_2","name":"secondo elemento","checked":true}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="true" aria-activedescendant="" aria-label="combo: 2 elementi selezionati" class="header" role="combobox" tabindex="0">
              <span class="body-3">combo<span>(2)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-check-all combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" dividercolor="gray800" htmltabindex="-1" role="presentation" size="large" class="check-all-wrapper">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-check-all" role="option" aria-selected="true">UNCHECK</span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="true" aria-label="primo elemento">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="option" aria-selected="true" aria-label="secondo elemento">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with maxCheckableItems", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" max-checkable-items="1" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" max-checkable-items="1" items='[{"id":"item_1","name":"primo elemento","checked":false},{"id":"item_2","name":"secondo elemento","checked":true}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="true" aria-activedescendant="" aria-label="combo: 1 elemento selezionato" class="header" role="combobox" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large" disabled="">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="presentation" aria-selected="false">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="option" aria-selected="true" aria-label="secondo elemento">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with maxCheckableItems and check all", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" max-checkable-items="3" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":true},{"id":"item_2","name":"secondo elemento","checked":false}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" max-checkable-items="3" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":true},{"id":"item_2","name":"secondo elemento","checked":false}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="true" aria-activedescendant="" aria-label="combo: 1 elemento selezionato" class="header" role="combobox" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-check-all combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" dividercolor="gray800" htmltabindex="-1" role="presentation" size="large" class="check-all-wrapper">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="indeterminated-checkbox" class=""></z-icon>
                          <span id="combobox-check-all" role="option" aria-selected="false">CHECK</span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="true" aria-label="primo elemento">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="option" aria-selected="false" aria-label="secondo elemento">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });

  it("Test render ZCombobox - open with maxCheckableItems and disabled check all", async () => {
    const page = await newSpecPage({
      components: [ZCombobox],
      html: `<z-combobox input-id="combobox" label="combo" max-checkable-items="1" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":true},{"id":"item_2","name":"secondo elemento","checked":false}]'></z-combobox>`,
    });
    page.rootInstance.isOpen = true;
    await page.waitForChanges();
    expect(page.root).toEqualHtml(`
        <z-combobox input-id="combobox" label="combo" max-checkable-items="1" has-check-all="true" check-all-text="CHECK" uncheck-all-text="UNCHECK" items='[{"id":"item_1","name":"primo elemento","checked":true},{"id":"item_2","name":"secondo elemento","checked":false}]'>
          <mock:shadow-root>
            <div class="open" data-action="combo-combobox" id="combobox">
              <div aria-controls="combobox_list" aria-expanded="true" aria-activedescendant="" aria-label="combo: 1 elemento selezionato" class="header" role="combobox" tabindex="0">
              <span class="body-3">combo<span>(1)</span></span>
                <z-icon class="big" name="caret-up" />
              </div>
              <div class="open-combo-data" id="open-combo-data">
                <div aria-label="combo" aria-multiselectable="true" aria-owns="combobox-check-all combobox-option-6974656d5f31 combobox-option-6974656d5f32" id="combobox_list" role="listbox">
                  <div role="presentation" tabindex="-1">
                    <ul role="presentation">
                      <z-list-element dividertype="element" dividercolor="gray800" htmltabindex="-1" role="presentation" size="large" class="check-all-wrapper" disabled="">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="indeterminated-checkbox" class=""></z-icon>
                          <span id="combobox-check-all" role="presentation" aria-selected="false">CHECK</span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="element" htmltabindex="-1" role="presentation" size="large">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox-checked" class=""></z-icon>
                          <span id="combobox-option-6974656d5f31" role="option" aria-selected="true" aria-label="primo elemento">
                            <span aria-hidden="true">primo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                      <z-list-element dividertype="none" htmltabindex="-1" role="presentation" size="large" disabled="">
                        <span class="option-wrap" role="presentation">
                          <z-icon name="checkbox" class=""></z-icon>
                          <span id="combobox-option-6974656d5f32" role="presentation" aria-selected="false">
                            <span aria-hidden="true">secondo elemento</span>
                          </span>
                        </span>
                      </z-list-element>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </mock:shadow-root>
        </z-combobox>
      `);
  });
});
