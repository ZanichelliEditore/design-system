# z-combobox

<!-- Auto Generated Below -->


## Properties

| Property            | Attribute             | Description                                                       | Type                                                          | Default                     |
| ------------------- | --------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------- |
| `checkAllText`      | `check-all-text`      | check all label (optional)                                        | `string`                                                      | `"Seleziona tutti"`         |
| `disabled`          | `disabled`            | the combobox is disabled                                          | `boolean`                                                     | `false`                     |
| `hasCheckAll`       | `has-check-all`       | show "check all" checkbox (optional)                              | `boolean`                                                     | `false`                     |
| `hasGroupItems`     | `has-group-items`     | group items by category                                           | `boolean`                                                     | `undefined`                 |
| `hasSearch`         | `has-search`          | show search input flag (optional)                                 | `boolean`                                                     | `false`                     |
| `htmlAriaLabel`     | `html-aria-label`     | the combobox aria-label                                           | `string`                                                      | `undefined`                 |
| `inputId`           | `input-id`            | input unique id                                                   | `string`                                                      | `` `combo-${randomId()}` `` |
| `isFixed`           | `is-fixed`            | fixed style flag                                                  | `boolean`                                                     | `false`                     |
| `isOpen`            | `is-open`             | toggle combo list opening flag                                    | `boolean`                                                     | `false`                     |
| `items`             | `items`               | list items array                                                  | `ComboItem[] \| string`                                       | `undefined`                 |
| `label`             | `label`               | label text                                                        | `string`                                                      | `undefined`                 |
| `maxCheckableItems` | `max-checkable-items` | max number of checkable items (0 = unlimited)                     | `number`                                                      | `0`                         |
| `noResultsLabel`    | `no-results-label`    | no result text message                                            | `string`                                                      | `"Nessun risultato"`        |
| `searchLabel`       | `search-label`        | search input label text (optional)                                | `string`                                                      | `undefined`                 |
| `searchPlaceholder` | `search-placeholder`  | search input placeholder text (optional)                          | `string`                                                      | `undefined`                 |
| `searchTitle`       | `search-title`        | search input title text (optional)                                | `string`                                                      | `undefined`                 |
| `size`              | `size`                | Available sizes: `big`, `small` and `x-small`. Defaults to `big`. | `ControlSize.BIG \| ControlSize.SMALL \| ControlSize.X_SMALL` | `ControlSize.BIG`           |
| `uncheckAllText`    | `uncheck-all-text`    | uncheck all label (optional)                                      | `string`                                                      | `"Deseleziona tutti"`       |


## Events

| Event            | Description                                                 | Type               |
| ---------------- | ----------------------------------------------------------- | ------------------ |
| `comboboxChange` | Emitted when value is checked/unchecked. Returns id, items. | `CustomEvent<any>` |


## Dependencies

### Depends on

- [z-icon](../z-icon)
- [z-list-element](../list/z-list-element)
- [z-list-group](../list/z-list-group)
- [z-input](../z-input)

### Graph
```mermaid
graph TD;
  z-combobox --> z-icon
  z-combobox --> z-list-element
  z-combobox --> z-list-group
  z-combobox --> z-input
  z-list-element --> z-icon
  z-list-element --> z-divider
  z-list-group --> z-divider
  z-input --> z-icon
  z-input --> z-input-message
  z-input-message --> z-icon
  style z-combobox fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
