# z-toast-notification

<!-- Auto Generated Below -->


## Overview

ZToastNotification component.

## Properties

| Property              | Attribute              | Description                                                                                  | Type                                                                                                                                                                                                                                                                                                                                                                     | Default     |
| --------------------- | ---------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `autoClose`           | `auto-close`           | toast notification closing timeout (ms)                                                      | `number`                                                                                                                                                                                                                                                                                                                                                                 | `undefined` |
| `closeButton`         | `close-button`         | toggles closing button rendering                                                             | `boolean`                                                                                                                                                                                                                                                                                                                                                                | `undefined` |
| `draggablePercentage` | `draggable-percentage` | toast notification draggable percentage                                                      | `number`                                                                                                                                                                                                                                                                                                                                                                 | `80`        |
| `heading`             | `heading`              | toast notification's title                                                                   | `string`                                                                                                                                                                                                                                                                                                                                                                 | `undefined` |
| `isDraggable`         | `is-draggable`         | toast notification can be draggable                                                          | `boolean`                                                                                                                                                                                                                                                                                                                                                                | `true`      |
| `message`             | `message`              | toast notification's message                                                                 | `string`                                                                                                                                                                                                                                                                                                                                                                 | `undefined` |
| `pauseOnFocusLoss`    | `pause-on-focus-loss`  | toast notification autoClose can be paused                                                   | `boolean`                                                                                                                                                                                                                                                                                                                                                                | `true`      |
| `transition`          | `transition`           | toast notification animation type: slide-in-left, slide-in-right, slide-in-down, slide-in-up | `ToastNotificationTransition.SLIDE_IN_DOWN \| ToastNotificationTransition.SLIDE_IN_LEFT \| ToastNotificationTransition.SLIDE_IN_RIGHT \| ToastNotificationTransition.SLIDE_IN_UP \| ToastNotificationTransition.SLIDE_OUT_DOWN \| ToastNotificationTransition.SLIDE_OUT_LEFT \| ToastNotificationTransition.SLIDE_OUT_RIGHT \| ToastNotificationTransition.SLIDE_OUT_UP` | `undefined` |
| `type`                | `type`                 | toast notification type: dark, light, accent, error, success, warning                        | `ToastNotification.ACCENT \| ToastNotification.DARK \| ToastNotification.ERROR \| ToastNotification.LIGHT \| ToastNotification.SUCCESS \| ToastNotification.WARNING`                                                                                                                                                                                                     | `undefined` |


## Events

| Event        | Description              | Type               |
| ------------ | ------------------------ | ------------------ |
| `toastClose` | notification close event | `CustomEvent<any>` |


## Slots

| Slot        | Description         |
| ----------- | ------------------- |
| `"button"`  | Custom button       |
| `"message"` | Custom HTML message |


## Dependencies

### Depends on

- [z-icon](../z-icon)

### Graph
```mermaid
graph TD;
  z-toast-notification --> z-icon
  style z-toast-notification fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
