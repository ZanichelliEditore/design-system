# z-button-sort

<!-- Auto Generated Below -->


## Properties

| Property        | Attribute         | Description                                | Type      | Default     |
| --------------- | ----------------- | ------------------------------------------ | --------- | ----------- |
| `buttonId`      | `button-id`       | id, should be unique                       | `string`  | `undefined` |
| `counter`       | `counter`         | occurrences counter (optional)             | `number`  | `undefined` |
| `descLabel`     | `desc-label`      | label content (descending)                 | `string`  | `undefined` |
| `isSelected`    | `is-selected`     | selected flag (optional)                   | `boolean` | `false`     |
| `label`         | `label`           | label content (ascending)                  | `string`  | `undefined` |
| `sortAsc`       | `sort-asc`        | sortable flag (optional)                   | `boolean` | `true`      |
| `sortLabelAsc`  | `sort-label-asc`  | sort label content (ascending) (optional)  | `string`  | `"A-Z"`     |
| `sortLabelDesc` | `sort-label-desc` | sort label content (descending) (optional) | `string`  | `"Z-A"`     |


## Events

| Event             | Description                                                     | Type               |
| ----------------- | --------------------------------------------------------------- | ------------------ |
| `buttonSortClick` | sorting direction click event, returns `buttonId` and `sortAsc` | `CustomEvent<any>` |


## Dependencies

### Depends on

- [z-icon](../z-icon)

### Graph
```mermaid
graph TD;
  z-button-sort --> z-icon
  style z-button-sort fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
