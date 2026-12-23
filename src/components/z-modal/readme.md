# z-modal

<!-- readme-group="modal" -->

```html
<z-modal
  modaltitle="titolotitolo"
  modalsubtitle="sottotitolo"
  >{modalcontent slot}</z-modal
>
```

<!-- Auto Generated Below -->


## Properties

| Property           | Attribute            | Description                                                                           | Type      | Default           |
| ------------------ | -------------------- | ------------------------------------------------------------------------------------- | --------- | ----------------- |
| `alertDialog`      | `alert-dialog`       | add role "alertDialog" to dialog (optional, default is false)                         | `boolean` | `false`           |
| `closable`         | `closable`           | if true, the modal is closable (optional, default is true)                            | `boolean` | `true`            |
| `closeButtonLabel` | `close-button-label` | aria-label for close button (optional)                                                | `string`  | `"chiudi modale"` |
| `lockPageScroll`   | `lock-page-scroll`   | if true, the page scroll is locked when the modal is open (optional, default is true) | `boolean` | `true`            |
| `modalId`          | `modal-id`           | unique id                                                                             | `string`  | `undefined`       |
| `modalSubtitle`    | `modal-subtitle`     | subtitle (optional)                                                                   | `string`  | `undefined`       |
| `modalTitle`       | `modal-title`        | title text (optional)                                                                 | `string`  | `undefined`       |
| `scrollInside`     | `scroll-inside`      | if true, the modal can scroll inside, if false the viewport can scroll                | `boolean` | `true`            |


## Events

| Event                  | Description                                    | Type               |
| ---------------------- | ---------------------------------------------- | ------------------ |
| `modalBackgroundClick` | emitted on background click, returns modalId   | `CustomEvent<any>` |
| `modalClose`           | emitted on close button click, returns modalId | `CustomEvent<any>` |
| `modalHeaderActive`    | emitted on modal header click, returns modalId | `CustomEvent<any>` |


## Methods

### `close() => Promise<void>`

close modal

#### Returns

Type: `Promise<void>`



### `open() => Promise<void>`

open modal

#### Returns

Type: `Promise<void>`




## Slots

| Slot                 | Description                       |
| -------------------- | --------------------------------- |
| `"modalCloseButton"` | slot for custom close button      |
| `"modalContent"`     | slot for the content of the modal |


## CSS Custom Properties

| Name                        | Description                                                                 |
| --------------------------- | --------------------------------------------------------------------------- |
| `--z-modal-content-padding` | padding of the modal's content. The default is `16px` (`--space-unit * 2`). |


## Dependencies

### Used by

 - [z-file-upload](../file-upload/z-file-upload)

### Depends on

- [z-icon](../z-icon)

### Graph
```mermaid
graph TD;
  z-modal --> z-icon
  z-file-upload --> z-modal
  style z-modal fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
