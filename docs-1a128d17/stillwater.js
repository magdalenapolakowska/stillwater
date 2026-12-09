/* @ds-bundle: {"format":4,"namespace":"StillwaterUI","components":[{"name":"Button"},{"name":"IconButton"},{"name":"TextField"},{"name":"Select"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"Badge"},{"name":"Alert"},{"name":"Tooltip"},{"name":"Tabs"},{"name":"Dialog"},{"name":"Card"},{"name":"StatCard"},{"name":"Table"},{"name":"Progress"},{"name":"Icon"},{"name":"VisuallyHidden"},{"name":"SearchField"},{"name":"Textarea"},{"name":"Chip"},{"name":"SegmentedControl"},{"name":"Menu"},{"name":"Breadcrumbs"},{"name":"SideNav"},{"name":"Pagination"},{"name":"Accordion"},{"name":"Avatar"},{"name":"Skeleton"},{"name":"EmptyState"},{"name":"Drawer"},{"name":"Toaster"},{"name":"DataTable"},{"name":"Popover"},{"name":"Combobox"},{"name":"Slider"},{"name":"FileUpload"},{"name":"DatePicker"}]} */
(function(){
"use strict";
"use strict";

/* StillwaterUI — accessible React components. Source of components/bundle.js. */
const React = window.React;
const { useState, useRef, useEffect, useLayoutEffect, useId, useCallback, useMemo, forwardRef, cloneElement } = React;
const cx = (...a) => a.filter(Boolean).join(" ");
/* ---------- Icon ---------- */
const PATHS = {
    // Arrows
    "arrow-up": "M12 19V5M6 11l6-6 6 6",
    "arrow-down": "M12 5v14M6 13l6 6 6-6",
    "arrow-left": "M19 12H5M11 6l-6 6 6 6",
    "arrow-right": "M5 12h14M13 6l6 6-6 6",
    "arrow-up-right": "M7 17L17 7M8 7h9v9",
    "arrow-down-right": "M7 7l10 10M17 8v9H8",
    "arrow-down-left": "M17 7L7 17M16 17H7V8",
    "arrow-up-left": "M17 17L7 7M7 16V7h9",
    "arrows-swap": "M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4",
    "arrows-vertical": "M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4",
    "chevron-up": "M6 15l6-6 6 6",
    "chevron-down": "M6 9l6 6 6-6",
    "chevron-left": "M15 6l-6 6 6 6",
    "chevron-right": "M9 6l6 6-6 6",
    "chevrons-left": "M11 7l-5 5 5 5M18 7l-5 5 5 5",
    "chevrons-right": "M13 7l5 5-5 5M6 7l5 5-5 5",
    "sort": "M8 9l4-4 4 4M8 15l4 4 4-4",
    "reply": "M9 15l-5-5 5-5M4 10h9a7 7 0 0 1 7 7v2",
    "undo": "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
    "redo": "M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3",
    "refresh": "M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4",
    "rotate": "M20 4v6h-6M20 10a8 8 0 1 0-2.3 6.3",
    "move": "M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3",
    "maximize": "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
    "minimize": "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5",
    "external": "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
    "log-in": "M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5M10 8l4 4-4 4M14 12H3",
    "log-out": "M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M16 8l4 4-4 4M20 12H9",
    // Interface
    "plus": "M12 5v14M5 12h14",
    "minus": "M5 12h14",
    "x": "M6 6l12 12M18 6L6 18",
    "check": "M4 12.5l5 5L20 6.5",
    "plus-circle": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v8M8 12h8",
    "minus-circle": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12h8",
    "check-square": "M4 4h16v16H4zM8 12l3 3 5-6",
    "more": "M4.5 12h1M11.5 12h1M18.5 12h1",
    "more-vertical": "M12 4.5v1M12 11.5v1M12 18.5v1",
    "grip": "M8.5 6h1M14.5 6h1M8.5 12h1M14.5 12h1M8.5 18h1M14.5 18h1",
    "menu": "M4 7h16M4 12h16M4 17h16",
    "search": "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5",
    "filter": "M4 5h16l-6 8v6l-4-2v-4z",
    "sliders": "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4",
    "gear": "M9.9 5.0L10.5 2.5L13.5 2.5L14.1 5.0L15.4 5.6L17.6 4.2L19.8 6.4L18.4 8.6L19.0 9.9L21.5 10.5L21.5 13.5L19.0 14.1L18.4 15.4L19.8 17.6L17.6 19.8L15.4 18.4L14.1 19.0L13.5 21.5L10.5 21.5L9.9 19.0L8.6 18.4L6.4 19.8L4.2 17.6L5.6 15.4L5.0 14.1L2.5 13.5L2.5 10.5L5.0 9.9L5.6 8.6L4.2 6.4L6.4 4.2L8.6 5.6zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "edit": "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
    "trash": "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
    "copy": "M8 8h12v12H8zM16 8V4H4v12h4",
    "link": "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    "download": "M12 4v11M7 10l5 5 5-5M5 20h14",
    "upload": "M12 16V4M7 9l5-5 5 5M5 20h14",
    "share": "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
    "save": "M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6",
    "print": "M7 9V4h10v5M7 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-3M7 14h10v6H7z",
    "eye": "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "eye-off": "M4 4l16 16M10 5.7c.6-.1 1.3-.2 2-.2 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.7 0 3.2-.5 4.4-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2",
    "lock": "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
    "unlock": "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.8-1.2",
    "key": "M8 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM10.8 13.2L20 4M16 8l2.5 2.5M18.5 5.5L21 8",
    "pin": "M9 4h6M10 4v6l-3 3v1h10v-1l-3-3V4M12 14v6",
    "bookmark": "M6 3.5h12V21l-6-4-6 4z",
    "star": "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z",
    "heart": "M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20z",
    "flag": "M5 21V4M5 4h11l-2 4 2 4H5",
    "zap": "M13 3L5 13.5h6.5L10.5 21 19 10.5h-6.5z",
    "toggle": "M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7zM16 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "keyboard": "M3 6h18v12H3zM6.5 10h1M10.5 10h1M14.5 10h1M7 14h10",
    "command": "M9 9V6.5A2.5 2.5 0 1 0 6.5 9H9zm0 0h6m-6 0v6m6-6V6.5A2.5 2.5 0 1 1 17.5 9H15zm0 0v6m0 0h-6m6 0v2.5a2.5 2.5 0 1 0 2.5-2.5H15zm-6 0v2.5A2.5 2.5 0 1 1 6.5 15H9z",
    "home": "M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5",
    // Status
    "info": "M12 11v5M12 8h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
    "help": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01",
    "check-circle": "M8 12.5l3 3 5-6M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
    "alert-circle": "M12 8v5M12 16h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
    "alert-triangle": "M12 9v4M12 16.5h.01M10.3 4.2L2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z",
    "x-circle": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6",
    "ban": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
    "loader": "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
    "circle-dashed": "M10.5 3.1a9 9 0 0 1 3 0M17.3 4.7a9 9 0 0 1 2 2M20.9 10.5a9 9 0 0 1 0 3M19.3 17.3a9 9 0 0 1-2 2M13.5 20.9a9 9 0 0 1-3 0M6.7 19.3a9 9 0 0 1-2-2M3.1 13.5a9 9 0 0 1 0-3M4.7 6.7a9 9 0 0 1 2-2",
    "bell": "M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0",
    "bell-off": "M4 4l16 16M8.5 5.2A6 6 0 0 1 18 11v4M6 11v5l-1.5 2H17M10 20.5a2 2 0 0 0 4 0",
    "shield": "M12 3l7.5 3v6c0 4.5-3.2 7.6-7.5 9-4.3-1.4-7.5-4.5-7.5-9V6z",
    "shield-check": "M12 3l7.5 3v6c0 4.5-3.2 7.6-7.5 9-4.3-1.4-7.5-4.5-7.5-9V6zM8.5 12l2.5 2.5 4.5-5",
    "thumbs-up": "M7 10v10H4V10zM7 10l4-7a2 2 0 0 1 2.5 2.4L12.5 9H19a1.5 1.5 0 0 1 1.5 1.8l-1.6 7.6A2 2 0 0 1 17 20H7",
    "thumbs-down": "M7 14V4H4v10zM7 14l4 7a2 2 0 0 0 2.5-2.4L12.5 15H19a1.5 1.5 0 0 0 1.5-1.8l-1.6-7.6A2 2 0 0 0 17 4H7",
    // Charts and data
    "chart": "M4 20h16M7 16v-5M12 16V7M17 16v-8",
    "chart-line": "M4 4v16h16M7 15l4-5 3 3 5-6",
    "chart-area": "M4 4v16h16M7 17v-4l4-4 3 3 5-5v10z",
    "chart-bar-horizontal": "M4 4v16M4 7h10M4 12h15M4 17h7",
    "chart-scatter": "M4 4v16h16M7.5 15h1M10.5 11h1M13.5 13.5h1M15.5 8h1M17.5 11h1",
    "pie-chart": "M12 3v9h9A9 9 0 1 1 12 3zM15 3.5A9 9 0 0 1 20.5 9H15z",
    "trending-up": "M3 17l6-6 4 4 8-8M15 7h6v6",
    "trending-down": "M3 7l6 6 4-4 8 8M15 17h6v-6",
    "activity": "M3 12h4l3-7 4 14 3-7h4",
    "gauge": "M4.5 17a8.5 8.5 0 1 1 15 0M12 13l4-4M11.5 13.5h1",
    "table": "M3.5 4.5h17v15h-17zM3.5 9.5h17M3.5 14.5h17M9.5 9.5v10",
    "database": "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    "layers": "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",
    "target": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11.5 12h1",
    "percent": "M19 5L5 19M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    "hash": "M5 9h15M4 15h15M10 3.5L8 20.5M16 3.5l-2 17",
    // Money and business
    "wallet": "M4 7h15a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3M15.5 13.5h1",
    "credit-card": "M3 6h18v12H3zM3 10h18M7 15h3",
    "receipt": "M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21zM9 8h6M9 12h6M9 16h3",
    "banknote": "M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6.5 10v4M17.5 10v4",
    "coins": "M9 17.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM12 7.4a5.5 5.5 0 1 1 0 9.2",
    "euro": "M17 6.5a6.5 6.5 0 1 0 0 11M4 10.5h9M4 13.5h9",
    "dollar": "M12 3v18M16.5 7.5C16 6 14.3 5 12 5 9.5 5 7.5 6.3 7.5 8.3c0 4.4 9 2.6 9 7.2 0 2-2 3.5-4.5 3.5-2.4 0-4.2-1.1-4.7-2.8",
    "calculator": "M6 3h12v18H6zM9 7h6M8.5 11h1M11.5 11h1M14.5 11h1M8.5 14h1M11.5 14h1M14.5 14h1M8.5 17h1M11.5 17h1M14.5 17h1",
    "briefcase": "M3.5 8h17v11h-17zM9 8V5h6v3M3.5 13h17",
    "building": "M5 21V4h10v17M15 9h4v12M3 21h18M8.5 8h3M8.5 12h3M8.5 16h3",
    "store": "M4 9l1.5-5h13L20 9M4 9h16v1.5a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0 2.7 2.7 0 0 1-5.3 0zM5 12v8h14v-8M10 20v-5h4v5",
    "shopping-cart": "M3 4h2.5l2.2 11h10.6l2-8H6.3M9.5 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    "shopping-bag": "M5 8h14l-1 13H6zM9 8V6.5a3 3 0 0 1 6 0V8",
    "package": "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9M8 5.3l8 4.4",
    "truck": "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    "gift": "M4 9h16v4H4zM5 13h14v8H5zM12 9v12M12 9c-1-2.5-2.5-4-4-4a2 2 0 0 0 0 4M12 9c1-2.5 2.5-4 4-4a2 2 0 0 1 0 4",
    "tag": "M3 12V4h8l9 9-8 8zM7.5 8h.01",
    // Communication
    "mail": "M3.5 6h17v12h-17zM4 7l8 6 8-6",
    "message": "M4 5h16v11H9l-5 4z",
    "messages": "M3 4h12v8H7l-4 3zM9 15v1h8l4 3V8h-3",
    "phone": "M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z",
    "send": "M21 3L10 14M21 3l-7 18-4-7-7-4z",
    "inbox": "M3 13l3-8h12l3 8v6H3zM3 13h5l1.5 2.5h5L16 13h5",
    "at-sign": "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm0 0v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1",
    "megaphone": "M4 10v4h3l9 4.5V5.5L7 10zM7 14l1.5 5h3l-1.2-4M19 9.5v5",
    "mic": "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11.5a6 6 0 0 0 12 0M12 17.5V21M9 21h6",
    "video": "M3 6.5h12v11H3zM15 10.5l6-3.5v10l-6-3.5",
    // People
    "user": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0",
    "users": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18.5 14a6.5 6.5 0 0 1 3 6",
    "user-plus": "M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6",
    "user-minus": "M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3.5 20a6.5 6.5 0 0 1 13 0M16 11h6",
    "user-check": "M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3.5 20a6.5 6.5 0 0 1 13 0M15.5 11l2 2 4-4",
    "user-x": "M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3.5 20a6.5 6.5 0 0 1 13 0M16.5 8.5l4 4M20.5 8.5l-4 4",
    "id-card": "M3 5h18v14H3zM9 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5.5 16a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3",
    "smile": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4 4 0 0 0 7 0M8.5 9.5h1M14.5 9.5h1",
    // Files and code
    "file": "M6 3h8l4 4v14H6zM14 3v4h4",
    "file-text": "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
    "file-plus": "M6 3h8l4 4v14H6zM14 3v4h4M12 11v6M9 14h6",
    "folder": "M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z",
    "folder-open": "M3 18V6a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v2M3 18l2.5-7h16l-2.5 7z",
    "clipboard": "M9 4h6v3H9zM9 5.5H6V21h12V5.5h-3M9 12h6M9 16h4",
    "image": "M3.5 4.5h17v15h-17zM9 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM20.5 15l-5-5L6 19.5",
    "paperclip": "M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.2 17.2a1.7 1.7 0 0 1-2.4-2.4L14.5 7",
    "book": "M4 4.5h6a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4zM20 4.5h-6a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20z",
    "archive": "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    "code": "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
    "terminal": "M3.5 4.5h17v15h-17zM7 9l3 3-3 3M12 15h5",
    // Time
    "calendar": "M4 6h16v14H4zM4 10h16M8 3.5v4M16 3.5v4",
    "calendar-check": "M4 6h16v14H4zM4 10h16M8 3.5v4M16 3.5v4M9 15l2 2 4-4",
    "clock": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    "timer": "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2 1.5M9.5 2.5h5",
    "hourglass": "M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9",
    "history": "M4 4v5h5M4.6 9A8 8 0 1 1 4 12M12 7.5V12l3 2",
    // Devices and places
    "monitor": "M4 4.5h16a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1zM8.5 20h7M12 16v4",
    "laptop": "M5 5h14v10H5zM3 19h18M3 19l2-4M21 19l-2-4",
    "smartphone": "M7 3h10v18H7zM11 18h2",
    "tablet": "M5 3h14v18H5zM11 18h2",
    "server": "M4 4h16v7H4zM4 13h16v7H4zM7.5 7.5h1M7.5 16.5h1",
    "cloud": "M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 4 4 0 0 1-.5 7.5z",
    "cloud-upload": "M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 4 4 0 0 1-.5 7.5zM12 17v-5M9.5 14.5L12 12l2.5 2.5",
    "wifi": "M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M11.5 19.5h1",
    "cpu": "M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
    "plug": "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
    "battery": "M3 7h15v10H3zM21 10.5v3M6 10v4M9.5 10v4",
    "power": "M12 3v9M7 5.5a8 8 0 1 0 10 0",
    "camera": "M3 8h4l2-3h6l2 3h4v11H3zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
    "headphones": "M4 18v-5a8 8 0 0 1 16 0v5M4 14h3v6H4zM17 14h3v6h-3z",
    "globe": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z",
    "map-pin": "M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    "map": "M3 6l6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5zM9 3.5v14.5M15 6v14.5",
    "compass": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z",
    // Layout and text
    "grid": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    "list": "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
    "columns": "M3.5 4.5h17v15h-17zM12 4.5v15",
    "sidebar": "M3.5 4.5h17v15h-17zM9 4.5v15",
    "layout-dashboard": "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z",
    "kanban": "M4 4h4.5v16H4zM10 4h4.5v10H10zM16 4h4v13h-4z",
    "align-left": "M4 6h16M4 10h10M4 14h16M4 18h10",
    "align-center": "M4 6h16M7 10h10M4 14h16M7 18h10",
    "align-right": "M4 6h16M10 10h10M4 14h16M10 18h10",
    "list-ordered": "M10 6h10M10 12h10M10 18h10M4 5l1.5-1V9M4 9h3M4 14.5a1.5 1.5 0 0 1 3 0c0 1.5-3 2-3 4.5h3",
    "list-checks": "M11 6h9M11 12h9M11 18h9M3.5 6l1.5 1.5L8 4.5M3.5 12l1.5 1.5L8 10.5M3.5 18l1.5 1.5L8 16.5",
    "bold": "M7 4h6a4 4 0 0 1 0 8H7zM7 12h7a4 4 0 0 1 0 8H7z",
    "italic": "M10 4h8M6 20h8M14 4l-4 16",
    "underline": "M7 4v7a5 5 0 0 0 10 0V4M5 20h14",
    "type": "M5 7V4h14v3M12 4v16M9 20h6",
    // Objects and nature
    "sun": "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
    "moon": "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
    "cloud-sun": "M8 3v1.5M3.5 8H2M4.3 4.3l1 1M12 7.5a4 4 0 0 0-6.5 3.2M9 19.5a3.5 3.5 0 0 1-.4-7 5 5 0 0 1 9.6 1.2 3 3 0 0 1-.2 5.8z",
    "sparkles": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
    "lightbulb": "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z",
    "rocket": "M12 15l-3-3c1-4.5 4.5-8.5 11-9-.5 6.5-4.5 10-9 11zM9 12H5l2.5-3.5H12M12 15v4l3.5-2.5V12M6 18c-1 .5-1.5 2-1.5 2s1.5-.5 2-1.5",
    "trophy": "M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4v3h-4z",
    "coffee": "M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v2M11 3v2",
    "droplet": "M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z",
    "flame": "M12 21c4 0 7-2.8 7-6.8 0-4.7-4.5-7-4.5-11.2C11 5 9.5 8 9.5 10.5 8 9.5 7.5 8 7.5 7 5.5 9 5 11.5 5 14.2 5 18.2 8 21 12 21z",
    "leaf": "M5 19c0-9 5-14 15-14 0 10-5 15-14 15zM5 19c3-4 6-6.5 9-8",
};
const ICON_CATEGORIES = {
    "Arrows": [
        "arrow-up",
        "arrow-down",
        "arrow-left",
        "arrow-right",
        "arrow-up-right",
        "arrow-down-right",
        "arrow-down-left",
        "arrow-up-left",
        "arrows-swap",
        "arrows-vertical",
        "chevron-up",
        "chevron-down",
        "chevron-left",
        "chevron-right",
        "chevrons-left",
        "chevrons-right",
        "sort",
        "reply",
        "undo",
        "redo",
        "refresh",
        "rotate",
        "move",
        "maximize",
        "minimize",
        "external",
        "log-in",
        "log-out"
    ],
    "Interface": [
        "plus",
        "minus",
        "x",
        "check",
        "plus-circle",
        "minus-circle",
        "check-square",
        "more",
        "more-vertical",
        "grip",
        "menu",
        "search",
        "filter",
        "sliders",
        "gear",
        "edit",
        "trash",
        "copy",
        "link",
        "download",
        "upload",
        "share",
        "save",
        "print",
        "eye",
        "eye-off",
        "lock",
        "unlock",
        "key",
        "pin",
        "bookmark",
        "star",
        "heart",
        "flag",
        "zap",
        "toggle",
        "keyboard",
        "command",
        "home"
    ],
    "Status": [
        "info",
        "help",
        "check-circle",
        "alert-circle",
        "alert-triangle",
        "x-circle",
        "ban",
        "loader",
        "circle-dashed",
        "bell",
        "bell-off",
        "shield",
        "shield-check",
        "thumbs-up",
        "thumbs-down"
    ],
    "Charts and data": [
        "chart",
        "chart-line",
        "chart-area",
        "chart-bar-horizontal",
        "chart-scatter",
        "pie-chart",
        "trending-up",
        "trending-down",
        "activity",
        "gauge",
        "table",
        "database",
        "layers",
        "target",
        "percent",
        "hash"
    ],
    "Money and business": [
        "wallet",
        "credit-card",
        "receipt",
        "banknote",
        "coins",
        "euro",
        "dollar",
        "calculator",
        "briefcase",
        "building",
        "store",
        "shopping-cart",
        "shopping-bag",
        "package",
        "truck",
        "gift",
        "tag"
    ],
    "Communication": [
        "mail",
        "message",
        "messages",
        "phone",
        "send",
        "inbox",
        "at-sign",
        "megaphone",
        "mic",
        "video"
    ],
    "People": [
        "user",
        "users",
        "user-plus",
        "user-minus",
        "user-check",
        "user-x",
        "id-card",
        "smile"
    ],
    "Files and code": [
        "file",
        "file-text",
        "file-plus",
        "folder",
        "folder-open",
        "clipboard",
        "image",
        "paperclip",
        "book",
        "archive",
        "code",
        "terminal"
    ],
    "Time": [
        "calendar",
        "calendar-check",
        "clock",
        "timer",
        "hourglass",
        "history"
    ],
    "Devices and places": [
        "monitor",
        "laptop",
        "smartphone",
        "tablet",
        "server",
        "cloud",
        "cloud-upload",
        "wifi",
        "cpu",
        "plug",
        "battery",
        "power",
        "camera",
        "headphones",
        "globe",
        "map-pin",
        "map",
        "compass"
    ],
    "Layout and text": [
        "grid",
        "list",
        "columns",
        "sidebar",
        "layout-dashboard",
        "kanban",
        "align-left",
        "align-center",
        "align-right",
        "list-ordered",
        "list-checks",
        "bold",
        "italic",
        "underline",
        "type"
    ],
    "Objects and nature": [
        "sun",
        "moon",
        "cloud-sun",
        "sparkles",
        "lightbulb",
        "rocket",
        "trophy",
        "coffee",
        "droplet",
        "flame",
        "leaf"
    ]
};
function Icon({ name, size = 16, strokeWidth = 1.75, label, className, ...rest }) {
    const d = PATHS[name] || PATHS.info;
    return (React.createElement("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", className: cx("sw-icon", className), role: label ? "img" : undefined, "aria-label": label, "aria-hidden": label ? undefined : true, focusable: "false", ...rest },
        React.createElement("path", { d: d })));
}
Icon.names = Object.keys(PATHS);
Icon.categories = ICON_CATEGORIES;
function VisuallyHidden({ children, as: Tag = "span" }) {
    return React.createElement(Tag, { className: "sw-sr-only" }, children);
}
function Spinner({ size = 16 }) {
    return (React.createElement("svg", { className: "sw-spinner", viewBox: "0 0 24 24", width: size, height: size, "aria-hidden": "true", focusable: "false" },
        React.createElement("circle", { cx: "12", cy: "12", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeOpacity: "0.25" }),
        React.createElement("path", { d: "M21 12a9 9 0 0 0-9-9", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round" })));
}
/* ---------- Button ---------- */
const Button = forwardRef(function Button({ variant = "secondary", size = "md", loading = false, iconStart, iconEnd, className, children, disabled, type = "button", ...rest }, ref) {
    return (React.createElement("button", { ref: ref, type: type, className: cx("sw-btn", "sw-btn--" + variant, "sw-btn--" + size, loading && "is-loading", className), disabled: disabled, "aria-busy": loading || undefined, ...rest },
        React.createElement("span", { className: "sw-btn__swap", "data-state": loading ? "loading" : "idle", "aria-hidden": "true" }, loading ? React.createElement(Spinner, null) : iconStart ? React.createElement(Icon, { name: iconStart }) : null),
        React.createElement("span", { className: "sw-btn__label" }, children),
        iconEnd && !loading ? React.createElement(Icon, { name: iconEnd }) : null));
});
const IconButton = forwardRef(function IconButton({ icon, label, variant = "quiet", size = "md", className, ...rest }, ref) {
    return (React.createElement("button", { ref: ref, type: "button", "aria-label": label, className: cx("sw-btn", "sw-btn--" + variant, "sw-btn--" + size, "sw-btn--icon", className), ...rest },
        React.createElement(Icon, { name: icon })));
});
/* ---------- Field wrapper (label + hint + error) ---------- */
function useFieldIds(id) {
    const auto = useId();
    const base = id || "sw" + auto.replace(/:/g, "");
    return { id: base, hint: base + "-hint", error: base + "-error" };
}
function FieldMessages({ ids, hint, error }) {
    return (React.createElement(React.Fragment, null,
        hint ? React.createElement("p", { id: ids.hint, className: "sw-field__hint" }, hint) : null,
        error ? (React.createElement("p", { id: ids.error, className: "sw-field__error" },
            React.createElement(Icon, { name: "alert-circle" }),
            " ",
            React.createElement("span", null, error))) : null));
}
function describedBy(ids, hint, error, extra) {
    return [extra, hint && ids.hint, error && ids.error].filter(Boolean).join(" ") || undefined;
}
function LabelText({ children, required, optional }) {
    return (React.createElement(React.Fragment, null,
        children,
        required ? React.createElement("span", { className: "sw-field__req", "aria-hidden": "true" }, " *") : null,
        optional ? React.createElement("span", { className: "sw-field__opt" }, " (optional)") : null));
}
const TextField = forwardRef(function TextField({ label, hint, error, required, optional, id, className, size = "md", type = "text", ...rest }, ref) {
    const ids = useFieldIds(id);
    return (React.createElement("div", { className: cx("sw-field", className) },
        React.createElement("label", { htmlFor: ids.id, className: "sw-field__label" },
            React.createElement(LabelText, { required: required, optional: optional }, label)),
        React.createElement("input", { ref: ref, id: ids.id, type: type, required: required, className: cx("sw-input", "sw-input--" + size), "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(ids, hint, error, rest["aria-describedby"]), ...rest }),
        React.createElement(FieldMessages, { ids: ids, hint: hint, error: error })));
});
const Select = forwardRef(function Select({ label, hint, error, required, id, options, placeholder, className, size = "md", children, ...rest }, ref) {
    const ids = useFieldIds(id);
    return (React.createElement("div", { className: cx("sw-field", className) },
        React.createElement("label", { htmlFor: ids.id, className: "sw-field__label" },
            React.createElement(LabelText, { required: required }, label)),
        React.createElement("div", { className: "sw-select" },
            React.createElement("select", { ref: ref, id: ids.id, required: required, className: cx("sw-input", "sw-input--" + size, "sw-select__control"), "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(ids, hint, error), ...rest },
                placeholder ? React.createElement("option", { value: "", disabled: true }, placeholder) : null,
                options ? options.map((o) => {
                    const opt = typeof o === "string" ? { value: o, label: o } : o;
                    return React.createElement("option", { key: opt.value, value: opt.value, disabled: opt.disabled }, opt.label);
                }) : children),
            React.createElement(Icon, { name: "chevron-down", className: "sw-select__chevron" })),
        React.createElement(FieldMessages, { ids: ids, hint: hint, error: error })));
});
/* ---------- Checkbox ---------- */
const Checkbox = forwardRef(function Checkbox({ label, description, indeterminate = false, id, className, ...rest }, ref) {
    const ids = useFieldIds(id);
    const inner = useRef(null);
    const setRef = useCallback((el) => {
        inner.current = el;
        if (typeof ref === "function")
            ref(el);
        else if (ref)
            ref.current = el;
    }, [ref]);
    useEffect(() => { if (inner.current)
        inner.current.indeterminate = !!indeterminate; }, [indeterminate]);
    return (React.createElement("div", { className: cx("sw-check", className) },
        React.createElement("span", { className: "sw-check__box" },
            React.createElement("input", { ref: setRef, id: ids.id, type: "checkbox", className: "sw-check__input", "aria-describedby": description ? ids.hint : undefined, ...rest }),
            React.createElement(Icon, { name: "check", className: "sw-check__mark sw-check__mark--check", strokeWidth: 2.5 }),
            React.createElement(Icon, { name: "minus", className: "sw-check__mark sw-check__mark--mixed", strokeWidth: 2.5 })),
        React.createElement("span", { className: "sw-check__text" },
            React.createElement("label", { htmlFor: ids.id, className: "sw-check__label" }, label),
            description ? React.createElement("span", { id: ids.hint, className: "sw-field__hint" }, description) : null)));
});
/* ---------- RadioGroup ---------- */
function RadioGroup({ legend, name, options, value, defaultValue, onChange, hint, orientation = "vertical", className }) {
    const ids = useFieldIds();
    const groupName = name || ids.id;
    const controlled = value !== undefined;
    const [inner, setInner] = useState(defaultValue);
    const current = controlled ? value : inner;
    return (React.createElement("fieldset", { className: cx("sw-radios", "sw-radios--" + orientation, className), "aria-describedby": hint ? ids.hint : undefined },
        React.createElement("legend", { className: "sw-field__label" }, legend),
        hint ? React.createElement("p", { id: ids.hint, className: "sw-field__hint" }, hint) : null,
        React.createElement("div", { className: "sw-radios__list" }, options.map((o) => {
            const oid = ids.id + "-" + o.value;
            return (React.createElement("div", { className: "sw-check sw-radio", key: o.value },
                React.createElement("span", { className: "sw-check__box sw-radio__box" },
                    React.createElement("input", { type: "radio", id: oid, name: groupName, value: o.value, className: "sw-check__input sw-radio__input", checked: current === o.value, disabled: o.disabled, "aria-describedby": o.description ? oid + "-d" : undefined, onChange: () => { if (!controlled)
                            setInner(o.value); onChange && onChange(o.value); } }),
                    React.createElement("span", { className: "sw-radio__dot", "aria-hidden": "true" })),
                React.createElement("span", { className: "sw-check__text" },
                    React.createElement("label", { htmlFor: oid, className: "sw-check__label" }, o.label),
                    o.description ? React.createElement("span", { id: oid + "-d", className: "sw-field__hint" }, o.description) : null)));
        }))));
}
/* ---------- Switch ---------- */
function Switch({ label, description, checked, defaultChecked = false, onChange, disabled, id, className }) {
    const ids = useFieldIds(id);
    const controlled = checked !== undefined;
    const [inner, setInner] = useState(defaultChecked);
    const on = controlled ? checked : inner;
    return (React.createElement("div", { className: cx("sw-switch", className) },
        React.createElement("button", { type: "button", role: "switch", id: ids.id, "aria-checked": on, disabled: disabled, "aria-labelledby": ids.id + "-l", "aria-describedby": description ? ids.hint : undefined, className: "sw-switch__track", onClick: () => { const n = !on; if (!controlled)
                setInner(n); onChange && onChange(n); } },
            React.createElement("span", { className: "sw-switch__thumb", "aria-hidden": "true" })),
        React.createElement("span", { className: "sw-check__text" },
            React.createElement("label", { id: ids.id + "-l", htmlFor: ids.id, className: "sw-check__label" }, label),
            description ? React.createElement("span", { id: ids.hint, className: "sw-field__hint" }, description) : null)));
}
/* ---------- Badge ---------- */
const TONE_ICON = { info: "info", success: "check-circle", warning: "alert-triangle", danger: "alert-circle" };
function Badge({ tone = "neutral", icon, children, className }) {
    const iconName = icon === false ? null : icon || TONE_ICON[tone];
    return (React.createElement("span", { className: cx("sw-badge", "sw-badge--" + tone, className) },
        iconName ? React.createElement(Icon, { name: iconName, size: 12, strokeWidth: 2 }) : null,
        children));
}
/* ---------- Alert ---------- */
function Alert({ tone = "info", title, children, onDismiss, action, className }) {
    const role = tone === "danger" ? "alert" : "status";
    return (React.createElement("div", { role: role, className: cx("sw-alert", "sw-alert--" + tone, className) },
        React.createElement(Icon, { name: TONE_ICON[tone] || "info", className: "sw-alert__icon" }),
        React.createElement("div", { className: "sw-alert__body" },
            title ? React.createElement("p", { className: "sw-alert__title" }, title) : null,
            children ? React.createElement("div", { className: "sw-alert__text" }, children) : null,
            action ? React.createElement("div", { className: "sw-alert__action" }, action) : null),
        onDismiss ? React.createElement(IconButton, { icon: "x", label: "Dismiss", size: "sm", onClick: onDismiss, className: "sw-alert__close" }) : null));
}
/* ---------- Tooltip ---------- */
function Tooltip({ content, children, placement = "top" }) {
    const ids = useFieldIds();
    const [open, setOpen] = useState(false);
    const hideTimer = useRef(null);
    const show = () => { clearTimeout(hideTimer.current); setOpen(true); };
    const hide = () => { clearTimeout(hideTimer.current); hideTimer.current = setTimeout(() => setOpen(false), 120); };
    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => { if (e.key === "Escape")
            setOpen(false); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);
    useEffect(() => () => clearTimeout(hideTimer.current), []);
    const child = React.Children.only(children);
    const trigger = cloneElement(child, {
        "aria-describedby": cx(child.props["aria-describedby"], ids.id),
        onFocus: (e) => { show(); child.props.onFocus && child.props.onFocus(e); },
        onBlur: (e) => { setOpen(false); child.props.onBlur && child.props.onBlur(e); },
    });
    return (React.createElement("span", { className: "sw-tooltip", onPointerEnter: show, onPointerLeave: hide },
        trigger,
        React.createElement("span", { id: ids.id, role: "tooltip", className: cx("sw-tooltip__bubble", "sw-tooltip__bubble--" + placement), "data-open": open }, content)));
}
/* ---------- Tabs ---------- */
function Tabs({ tabs, value, defaultValue, onChange, label, className }) {
    const ids = useFieldIds();
    const controlled = value !== undefined;
    const [inner, setInner] = useState(defaultValue || (tabs[0] && tabs[0].id));
    const current = controlled ? value : inner;
    const refs = useRef({});
    const enabled = tabs.filter((t) => !t.disabled);
    const select = (id, focus) => {
        if (!controlled)
            setInner(id);
        onChange && onChange(id);
        if (focus && refs.current[id])
            refs.current[id].focus();
    };
    const onKeyDown = (e) => {
        const i = enabled.findIndex((t) => t.id === current);
        let next = null;
        if (e.key === "ArrowRight")
            next = enabled[(i + 1) % enabled.length];
        else if (e.key === "ArrowLeft")
            next = enabled[(i - 1 + enabled.length) % enabled.length];
        else if (e.key === "Home")
            next = enabled[0];
        else if (e.key === "End")
            next = enabled[enabled.length - 1];
        if (next) {
            e.preventDefault();
            select(next.id, true);
        }
    };
    return (React.createElement("div", { className: cx("sw-tabs", className) },
        React.createElement("div", { role: "tablist", "aria-label": label, className: "sw-tabs__list", onKeyDown: onKeyDown }, tabs.map((t) => {
            const sel = t.id === current;
            return (React.createElement("button", { key: t.id, type: "button", role: "tab", id: ids.id + "-tab-" + t.id, ref: (el) => (refs.current[t.id] = el), "aria-selected": sel, "aria-controls": ids.id + "-panel-" + t.id, tabIndex: sel ? 0 : -1, disabled: t.disabled, className: "sw-tabs__tab", onClick: () => select(t.id) },
                t.label,
                t.count !== undefined ? React.createElement("span", { className: "sw-tabs__count" }, t.count) : null));
        })),
        tabs.map((t) => (React.createElement("div", { key: t.id, role: "tabpanel", id: ids.id + "-panel-" + t.id, "aria-labelledby": ids.id + "-tab-" + t.id, hidden: t.id !== current, tabIndex: 0, className: "sw-tabs__panel" }, t.id === current ? t.content : null)))));
}
/* ---------- Dialog ---------- */
function Dialog({ open, onClose, title, description, children, footer, size = "md", closeLabel = "Close" }) {
    const ref = useRef(null);
    const opener = useRef(null);
    const ids = useFieldIds();
    useEffect(() => {
        const d = ref.current;
        if (!d)
            return;
        if (open && !d.open) {
            opener.current = document.activeElement;
            d.showModal();
        }
        else if (!open && d.open) {
            d.close();
        }
        if (!open && opener.current && opener.current.focus) {
            opener.current.focus();
            opener.current = null;
        }
    }, [open]);
    return (React.createElement("dialog", { ref: ref, className: cx("sw-dialog", "sw-dialog--" + size), "aria-labelledby": ids.id + "-t", "aria-describedby": description ? ids.id + "-d" : undefined, onCancel: (e) => { e.preventDefault(); onClose && onClose(); }, onClick: (e) => { if (e.target === ref.current)
            onClose && onClose(); } },
        React.createElement("div", { className: "sw-dialog__inner" },
            React.createElement("header", { className: "sw-dialog__header" },
                React.createElement("h2", { id: ids.id + "-t", className: "sw-dialog__title" }, title),
                React.createElement(IconButton, { icon: "x", label: closeLabel, size: "sm", onClick: () => onClose && onClose() })),
            description ? React.createElement("p", { id: ids.id + "-d", className: "sw-dialog__desc" }, description) : null,
            children ? React.createElement("div", { className: "sw-dialog__body" }, children) : null,
            footer ? React.createElement("footer", { className: "sw-dialog__footer" }, footer) : null)));
}
/* ---------- Card ---------- */
function Card({ title, description, actions, children, footer, as: Tag = "section", className }) {
    const ids = useFieldIds();
    return (React.createElement(Tag, { className: cx("sw-card", className), "aria-labelledby": title ? ids.id + "-t" : undefined },
        title || actions ? (React.createElement("div", { className: "sw-card__header" },
            React.createElement("div", null,
                title ? React.createElement("h3", { id: ids.id + "-t", className: "sw-card__title" }, title) : null,
                description ? React.createElement("p", { className: "sw-card__desc" }, description) : null),
            actions ? React.createElement("div", { className: "sw-card__actions" }, actions) : null)) : null,
        children ? React.createElement("div", { className: "sw-card__body" }, children) : null,
        footer ? React.createElement("div", { className: "sw-card__footer" }, footer) : null));
}
/* ---------- StatCard ---------- */
function StatCard({ label, value, delta, comparison = "vs previous period", trend = "flat", goodDirection = "up", hint, className }) {
    const good = trend === "flat" ? "neutral" : trend === goodDirection ? "good" : "bad";
    const word = trend === "up" ? "Up" : trend === "down" ? "Down" : "No change";
    return (React.createElement("div", { className: cx("sw-card", "sw-stat", className) },
        React.createElement("p", { className: "sw-stat__label" }, label),
        React.createElement("p", { className: "sw-stat__value" }, value),
        delta !== undefined ? (React.createElement("p", { className: cx("sw-stat__delta", "sw-stat__delta--" + good) },
            React.createElement(Icon, { name: trend === "up" ? "arrow-up" : trend === "down" ? "arrow-down" : "minus", size: 14, strokeWidth: 2 }),
            React.createElement("span", null,
                React.createElement(VisuallyHidden, null,
                    word,
                    " "),
                delta),
            React.createElement("span", { className: "sw-stat__comparison" }, comparison))) : null,
        hint ? React.createElement("p", { className: "sw-field__hint" }, hint) : null));
}
/* ---------- Table ---------- */
function Table({ caption, hideCaption = false, columns, rows, rowKey = "id", sort, defaultSort, onSortChange, emptyMessage = "No results", className }) {
    const controlled = sort !== undefined;
    const [inner, setInner] = useState(defaultSort || null);
    const current = controlled ? sort : inner;
    const sorted = React.useMemo(() => {
        if (!current || controlled)
            return rows;
        const col = columns.find((c) => c.key === current.key);
        const get = col && col.sortValue ? col.sortValue : (r) => r[current.key];
        return [...rows].sort((a, b) => {
            const x = get(a), y = get(b);
            const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
            return current.direction === "desc" ? -r : r;
        });
    }, [rows, current, columns, controlled]);
    const toggle = (key) => {
        const next = current && current.key === key && current.direction === "asc" ? { key, direction: "desc" } : { key, direction: "asc" };
        if (!controlled)
            setInner(next);
        onSortChange && onSortChange(next);
    };
    return (React.createElement("div", { className: cx("sw-table-wrap", className), tabIndex: 0, role: "region", "aria-label": typeof caption === "string" ? caption : undefined },
        React.createElement("table", { className: "sw-table" },
            React.createElement("caption", { className: hideCaption ? "sw-sr-only" : "sw-table__caption" }, caption),
            React.createElement("thead", null,
                React.createElement("tr", null, columns.map((c) => {
                    const active = current && current.key === c.key;
                    const ariaSort = active ? (current.direction === "asc" ? "ascending" : "descending") : c.sortable ? "none" : undefined;
                    return (React.createElement("th", { key: c.key, scope: "col", "aria-sort": ariaSort, className: cx(c.align === "end" && "is-end") }, c.sortable ? (React.createElement("button", { type: "button", className: "sw-table__sort", onClick: () => toggle(c.key) },
                        c.header,
                        React.createElement(Icon, { name: active ? (current.direction === "asc" ? "arrow-up" : "arrow-down") : "sort", size: 14, className: active ? "" : "sw-table__sort-idle" }))) : c.header));
                }))),
            React.createElement("tbody", null, sorted.length === 0 ? (React.createElement("tr", null,
                React.createElement("td", { colSpan: columns.length, className: "sw-table__empty" }, emptyMessage))) : sorted.map((r) => (React.createElement("tr", { key: r[rowKey] }, columns.map((c, i) => {
                const content = c.render ? c.render(r) : r[c.key];
                const cls = cx(c.align === "end" && "is-end", c.numeric && "is-num");
                return i === 0 && c.rowHeader !== false
                    ? React.createElement("th", { key: c.key, scope: "row", className: cls }, content)
                    : React.createElement("td", { key: c.key, className: cls }, content);
            }))))))));
}
/* ---------- Progress ---------- */
function Progress({ label, value, max = 100, showValue = true, valueText, tone = "accent", className }) {
    const ids = useFieldIds();
    const pct = Math.max(0, Math.min(100, (value / max) * 100));
    const text = valueText || Math.round(pct) + "%";
    return (React.createElement("div", { className: cx("sw-progress", "sw-progress--" + tone, className) },
        React.createElement("div", { className: "sw-progress__top" },
            React.createElement("span", { id: ids.id + "-l", className: "sw-field__label" }, label),
            showValue ? React.createElement("span", { className: "sw-progress__value", "aria-hidden": "true" }, text) : null),
        React.createElement("div", { className: "sw-progress__track", role: "progressbar", "aria-labelledby": ids.id + "-l", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, "aria-valuetext": text },
            React.createElement("div", { className: "sw-progress__fill", style: { width: pct + "%" } }))));
}
/* ======================================================================
   Navigation, overlays, data and feedback components (v0.2)
   ====================================================================== */
function useControlled(value, defaultValue, onChange) {
    const [inner, setInner] = useState(defaultValue);
    const controlled = value !== undefined;
    const current = controlled ? value : inner;
    const set = (next) => { if (!controlled)
        setInner(next); onChange && onChange(next); };
    return [current, set];
}
/* ---------- SearchField ---------- */
function SearchField({ label = "Search", hideLabel = false, value, defaultValue = "", onChange, placeholder, size = "md", id, className, clearLabel = "Clear search" }) {
    const ids = useFieldIds(id);
    const [q, setQ] = useControlled(value, defaultValue, onChange);
    const input = useRef(null);
    return (React.createElement("div", { className: cx("sw-field", className) },
        React.createElement("label", { htmlFor: ids.id, className: hideLabel ? "sw-sr-only" : "sw-field__label" }, label),
        React.createElement("div", { className: "sw-search" },
            React.createElement(Icon, { name: "search", className: "sw-search__icon" }),
            React.createElement("input", { ref: input, id: ids.id, type: "search", value: q, placeholder: placeholder, autoComplete: "off", className: cx("sw-input", "sw-input--" + size, "sw-search__input"), onChange: (e) => setQ(e.target.value), onKeyDown: (e) => { if (e.key === "Escape" && q) {
                    e.preventDefault();
                    setQ("");
                } } }),
            q ? React.createElement(IconButton, { icon: "x", label: clearLabel, size: "sm", className: "sw-search__clear", onClick: () => { setQ(""); input.current && input.current.focus(); } }) : null)));
}
/* ---------- Textarea ---------- */
const Textarea = forwardRef(function Textarea({ label, hint, error, required, optional, id, rows = 4, maxLength, value, defaultValue, onChange, className, ...rest }, ref) {
    const ids = useFieldIds(id);
    const [text, setText] = useControlled(value, defaultValue || "", onChange ? (v) => onChange(v) : undefined);
    const left = maxLength ? maxLength - text.length : null;
    return (React.createElement("div", { className: cx("sw-field", className) },
        React.createElement("label", { htmlFor: ids.id, className: "sw-field__label" },
            React.createElement(LabelText, { required: required, optional: optional }, label)),
        React.createElement("textarea", { ref: ref, id: ids.id, rows: rows, required: required, maxLength: maxLength, value: text, onChange: (e) => setText(e.target.value), className: "sw-input sw-textarea", "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(ids, hint, error, maxLength ? ids.id + "-count" : undefined), ...rest }),
        React.createElement("div", { className: "sw-textarea__foot" },
            React.createElement("div", null,
                React.createElement(FieldMessages, { ids: ids, hint: hint, error: error })),
            maxLength ? React.createElement("span", { id: ids.id + "-count", className: cx("sw-textarea__count", left <= 10 && "is-low"), "aria-live": left <= 10 ? "polite" : "off" },
                left,
                " characters left") : null)));
});
/* ---------- Chip ---------- */
function Chip({ children, selected, onToggle, onRemove, removeLabel, icon, count, className }) {
    if (onToggle) {
        return (React.createElement("button", { type: "button", "aria-pressed": !!selected, onClick: () => onToggle(!selected), className: cx("sw-chip", "sw-chip--toggle", className) },
            selected ? React.createElement(Icon, { name: "check", size: 14, strokeWidth: 2 }) : icon ? React.createElement(Icon, { name: icon, size: 14, strokeWidth: 2 }) : null,
            React.createElement("span", null, children),
            count !== undefined ? React.createElement("span", { className: "sw-chip__count" }, count) : null));
    }
    return (React.createElement("span", { className: cx("sw-chip", onRemove && "sw-chip--removable", className) },
        icon ? React.createElement(Icon, { name: icon, size: 14, strokeWidth: 2 }) : null,
        React.createElement("span", null, children),
        onRemove ? (React.createElement("button", { type: "button", className: "sw-chip__remove", "aria-label": removeLabel || "Remove " + (typeof children === "string" ? children : "filter"), onClick: onRemove },
            React.createElement(Icon, { name: "x", size: 12, strokeWidth: 2.25 }))) : null));
}
/* ---------- SegmentedControl ---------- */
function SegmentedControl({ label, hideLabel = false, options, value, defaultValue, onChange, name, iconOnly = "auto", size = "md", className }) {
    const ids = useFieldIds();
    const [current, set] = useControlled(value, defaultValue !== undefined ? defaultValue : options[0] && options[0].value, onChange);
    const box = useRef(null);
    const [compact, setCompact] = useState(iconOnly === true);
    useEffect(() => {
        if (iconOnly !== "auto") {
            setCompact(iconOnly === true);
            return;
        }
        const el = box.current;
        if (!el)
            return;
        const fit = () => {
            el.classList.remove("is-compact"); // measure with the text showing
            const tight = Array.from(el.children).some((l) => l.scrollWidth > l.clientWidth + 1);
            el.classList.toggle("is-compact", tight);
            setCompact(tight);
        };
        const ro = new ResizeObserver(fit);
        ro.observe(el);
        if (document.fonts && document.fonts.ready)
            document.fonts.ready.then(fit);
        return () => ro.disconnect();
    }, [iconOnly, options.length]);
    return (React.createElement("fieldset", { className: cx("sw-seg", "sw-seg--" + size, className) },
        React.createElement("legend", { className: hideLabel ? "sw-sr-only" : "sw-seg__legend" }, label),
        React.createElement("div", { ref: box, className: cx("sw-seg__opts", compact && "is-compact"), style: { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` } }, options.map((o) => (React.createElement("label", { key: o.value, className: "sw-seg__opt", title: o.icon ? o.label : undefined },
            React.createElement("input", { type: "radio", name: name || ids.id, value: o.value, checked: current === o.value, disabled: o.disabled, onChange: () => set(o.value) }),
            o.icon ? React.createElement(Icon, { name: o.icon, size: 14, strokeWidth: 2 }) : null,
            React.createElement("span", { className: o.icon ? "sw-seg__text" : undefined }, o.label)))))));
}
/* ---------- Menu (menu button pattern) ---------- */
function Menu({ label, icon, iconOnly = false, variant = "secondary", size = "md", items, align = "start", className, triggerProps }) {
    const ids = useFieldIds();
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState(null);
    const trigger = useRef(null);
    const menu = useRef(null);
    const focusables = () => (menu.current ? Array.from(menu.current.querySelectorAll('[role^="menuitem"]:not([aria-disabled="true"])')) : []);
    const place = () => {
        const t = trigger.current;
        if (!t)
            return;
        const r = t.getBoundingClientRect(), mh = menu.current ? menu.current.offsetHeight : 240, mw = menu.current ? menu.current.offsetWidth : 200;
        const below = window.innerHeight - r.bottom > mh + 8 || r.top < mh + 8;
        let left = align === "end" ? r.right - mw : r.left;
        left = Math.max(8, Math.min(left, window.innerWidth - mw - 8));
        setPos({ top: below ? r.bottom + 4 : r.top - mh - 4, left });
    };
    const close = (refocus) => { setOpen(false); if (refocus && trigger.current)
        trigger.current.focus(); };
    useEffect(() => {
        if (!open)
            return;
        place();
        const f = focusables();
        f[0] && f[0].focus();
        const onDoc = (e) => { if (menu.current && !menu.current.contains(e.target) && !trigger.current.contains(e.target))
            close(false); };
        const onMove = () => place();
        document.addEventListener("pointerdown", onDoc);
        window.addEventListener("resize", onMove);
        window.addEventListener("scroll", onMove, true);
        return () => { document.removeEventListener("pointerdown", onDoc); window.removeEventListener("resize", onMove); window.removeEventListener("scroll", onMove, true); };
    }, [open]);
    const onMenuKey = (e) => {
        const f = focusables();
        const i = f.indexOf(document.activeElement);
        if (e.key === "ArrowDown") {
            e.preventDefault();
            f[(i + 1) % f.length].focus();
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            f[(i - 1 + f.length) % f.length].focus();
        }
        else if (e.key === "Home") {
            e.preventDefault();
            f[0].focus();
        }
        else if (e.key === "End") {
            e.preventDefault();
            f[f.length - 1].focus();
        }
        else if (e.key === "Escape") {
            e.preventDefault();
            close(true);
        }
        else if (e.key === "Tab") {
            close(false);
        }
        else if (e.key.length === 1 && /\S/.test(e.key)) {
            const ch = e.key.toLowerCase();
            const next = f.slice(i + 1).concat(f.slice(0, i + 1)).find((el) => el.textContent.trim().toLowerCase().startsWith(ch));
            next && next.focus();
        }
    };
    const choose = (item) => {
        if (item.disabled)
            return;
        item.onSelect && item.onSelect(!item.checked);
        if (item.type === "checkbox")
            return; // stays open so several can be toggled
        close(true);
    };
    const onTriggerKey = (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setOpen(true);
    } };
    return (React.createElement("span", { className: cx("sw-menu", className) },
        iconOnly ? (React.createElement(IconButton, { ref: trigger, icon: icon || "more", label: label, variant: variant === "secondary" ? "quiet" : variant, size: size, "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": open ? ids.id : undefined, onClick: () => setOpen((o) => !o), onKeyDown: onTriggerKey, ...triggerProps })) : (React.createElement(Button, { ref: trigger, variant: variant, size: size, iconStart: icon, iconEnd: "chevron-down", "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": open ? ids.id : undefined, onClick: () => setOpen((o) => !o), onKeyDown: onTriggerKey, ...triggerProps }, label)),
        open ? (React.createElement("ul", { ref: menu, id: ids.id, role: "menu", "aria-label": typeof label === "string" ? label : undefined, className: "sw-menu__list", style: pos ? { top: pos.top + "px", left: pos.left + "px" } : { top: "0px", left: "0px", opacity: 0 }, onKeyDown: onMenuKey }, items.map((it, i) => {
            if (it.type === "separator")
                return React.createElement("li", { key: "s" + i, role: "separator", className: "sw-menu__sep" });
            if (it.type === "label")
                return React.createElement("li", { key: "l" + i, role: "presentation", className: "sw-menu__label" }, it.label);
            const role = it.type === "checkbox" ? "menuitemcheckbox" : it.type === "radio" ? "menuitemradio" : "menuitem";
            const checkable = it.type === "checkbox" || it.type === "radio";
            return (React.createElement("li", { key: it.id || i, role: role, tabIndex: -1, "aria-checked": checkable ? !!it.checked : undefined, "aria-disabled": it.disabled || undefined, className: cx("sw-menu__item", it.danger && "is-danger"), onClick: () => choose(it), onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    choose(it);
                } } },
                checkable ? React.createElement("span", { className: "sw-menu__check", "aria-hidden": "true" }, it.checked ? React.createElement(Icon, { name: it.type === "radio" ? "check" : "check", size: 14, strokeWidth: 2 }) : null)
                    : it.icon ? React.createElement(Icon, { name: it.icon, size: 16 }) : null,
                React.createElement("span", { className: "sw-menu__text" }, it.label),
                it.hint ? React.createElement("span", { className: "sw-menu__hint" }, it.hint) : null));
        }))) : null));
}
/* ---------- Breadcrumbs ---------- */
function Breadcrumbs({ items, label = "Breadcrumb", className }) {
    return (React.createElement("nav", { "aria-label": label, className: cx("sw-crumbs", className) },
        React.createElement("ol", null, items.map((it, i) => {
            const last = i === items.length - 1;
            return (React.createElement("li", { key: i },
                last ? React.createElement("span", { "aria-current": "page" }, it.label) : React.createElement("a", { href: it.href, onClick: it.onClick }, it.label),
                !last ? React.createElement(Icon, { name: "chevron-right", size: 14, className: "sw-crumbs__sep" }) : null));
        }))));
}
/* ---------- SideNav (nested, collapsible groups) ---------- */
function navContains(item, current) { return item.id === current || (item.children || []).some((c) => navContains(c, current)); }
function SideNav({ items, current, label = "Main", defaultOpen = [], className, onNavigate }) {
    const [open, setOpen] = useState(() => new Set(defaultOpen.concat(items.filter((it) => it.children && navContains(it, current)).map((it) => it.id))));
    useEffect(() => {
        items.forEach((it) => { if (it.children && navContains(it, current) && !open.has(it.id))
            setOpen((s) => new Set(s).add(it.id)); });
    }, [current]);
    const toggle = (id) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
    const ids = useFieldIds();
    const renderItems = (list, depth) => (React.createElement("ul", { className: depth ? "sw-nav__sub" : "sw-nav__list" }, list.map((it) => {
        if (it.children) {
            const isOpen = open.has(it.id), has = navContains(it, current);
            return (React.createElement("li", { key: it.id },
                React.createElement("button", { type: "button", className: cx("sw-nav__item", "sw-nav__group", has && "has-current"), "aria-expanded": isOpen, "aria-controls": ids.id + "-" + it.id, onClick: () => toggle(it.id) },
                    it.icon ? React.createElement(Icon, { name: it.icon }) : null,
                    React.createElement("span", { className: "sw-nav__text" }, it.label),
                    React.createElement(Icon, { name: "chevron-down", size: 14, className: "sw-nav__chev" })),
                React.createElement("div", { id: ids.id + "-" + it.id, hidden: !isOpen }, renderItems(it.children, depth + 1))));
        }
        return (React.createElement("li", { key: it.id },
            React.createElement("a", { href: it.href, className: "sw-nav__item", "aria-current": it.id === current ? "page" : undefined, onClick: onNavigate ? (e) => onNavigate(it, e) : undefined },
                it.icon ? React.createElement(Icon, { name: it.icon }) : depth ? React.createElement("span", { className: "sw-nav__dot", "aria-hidden": "true" }) : null,
                React.createElement("span", { className: "sw-nav__text" }, it.label),
                it.badge ? React.createElement("span", { className: "sw-nav__badge" }, it.badge) : null)));
    })));
    return React.createElement("nav", { "aria-label": label, className: cx("sw-nav", className) }, renderItems(items, 0));
}
/* ---------- Pagination ---------- */
function pageList(page, count, sib) {
    const out = [], add = (p) => out.push(p);
    const start = Math.max(2, page - sib), end = Math.min(count - 1, page + sib);
    add(1);
    if (start > 2)
        add("…a");
    for (let p = start; p <= end; p++)
        add(p);
    if (end < count - 1)
        add("…b");
    if (count > 1)
        add(count);
    return out;
}
function Pagination({ page, pageCount, onChange, label = "Pagination", siblingCount = 1, total, pageSize, pageSizeOptions, onPageSizeChange, itemLabel = "rows", className }) {
    const go = (p) => onChange && onChange(Math.min(pageCount, Math.max(1, p)));
    const from = total ? (page - 1) * pageSize + 1 : 0, to = total ? Math.min(total, page * pageSize) : 0;
    return (React.createElement("div", { className: cx("sw-pager", className) },
        total !== undefined ? React.createElement("p", { className: "sw-pager__summary" }, total === 0 ? `No ${itemLabel}` : `${from.toLocaleString("en-US")}–${to.toLocaleString("en-US")} of ${total.toLocaleString("en-US")} ${itemLabel}`) : null,
        pageSizeOptions && onPageSizeChange ? (React.createElement(Select, { label: "Rows per page", className: "sw-pager__size", size: "sm", value: String(pageSize), onChange: (e) => onPageSizeChange(Number(e.target.value)), options: pageSizeOptions.map((n) => ({ value: String(n), label: String(n) })) })) : null,
        pageCount > 1 ? (React.createElement("nav", { "aria-label": label },
            React.createElement("ul", { className: "sw-pager__list" },
                React.createElement("li", null,
                    React.createElement(IconButton, { icon: "chevron-left", label: "Previous page", size: "sm", variant: "quiet", disabled: page <= 1, onClick: () => go(page - 1) })),
                pageList(page, pageCount, siblingCount).map((p) => typeof p === "string"
                    ? React.createElement("li", { key: p, className: "sw-pager__gap", "aria-hidden": "true" }, "\u2026")
                    : React.createElement("li", { key: p },
                        React.createElement("button", { type: "button", className: "sw-pager__page", "aria-current": p === page ? "page" : undefined, "aria-label": `Page ${p}`, onClick: () => go(p) }, p))),
                React.createElement("li", null,
                    React.createElement(IconButton, { icon: "chevron-right", label: "Next page", size: "sm", variant: "quiet", disabled: page >= pageCount, onClick: () => go(page + 1) }))))) : null));
}
/* ---------- Accordion ---------- */
function Accordion({ items, multiple = true, defaultOpen = [], headingLevel = 3, className }) {
    const ids = useFieldIds();
    const [open, setOpen] = useState(() => new Set(defaultOpen));
    const H = "h" + headingLevel;
    const toggle = (id) => setOpen((s) => { const n = multiple ? new Set(s) : new Set(s.has(id) ? [id] : []); n.has(id) ? n.delete(id) : n.add(id); return n; });
    return (React.createElement("div", { className: cx("sw-acc", className) }, items.map((it) => {
        const isOpen = open.has(it.id);
        return (React.createElement("div", { key: it.id, className: cx("sw-acc__item", isOpen && "is-open") },
            React.createElement(H, { className: "sw-acc__heading" },
                React.createElement("button", { type: "button", id: ids.id + "-b-" + it.id, "aria-expanded": isOpen, "aria-controls": ids.id + "-p-" + it.id, onClick: () => toggle(it.id), className: "sw-acc__button" },
                    React.createElement("span", null, it.title),
                    React.createElement(Icon, { name: "chevron-down", className: "sw-acc__chev" }))),
            React.createElement("div", { id: ids.id + "-p-" + it.id, role: "region", "aria-labelledby": ids.id + "-b-" + it.id, hidden: !isOpen, className: "sw-acc__panel" }, it.content)));
    })));
}
/* ---------- Avatar ---------- */
const AVATAR_TONES = ["info", "success", "warning", "danger", "neutral"];
function Avatar({ name, size = "md", decorative = false, className }) {
    const initials = (name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
    let h = 0;
    for (const c of name || "")
        h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const tone = AVATAR_TONES[h % AVATAR_TONES.length];
    return (React.createElement("span", { className: cx("sw-avatar", "sw-avatar--" + size, "sw-avatar--" + tone, className), role: decorative ? undefined : "img", "aria-label": decorative ? undefined : name, "aria-hidden": decorative || undefined },
        React.createElement("span", { "aria-hidden": "true" }, initials)));
}
/* ---------- Skeleton ---------- */
function Skeleton({ width = "100%", height = 12, radius, lines = 1, className }) {
    return (React.createElement("span", { className: cx("sw-skel-group", className), "aria-hidden": "true" }, Array.from({ length: lines }, (_, i) => (React.createElement("span", { key: i, className: "sw-skel", style: { width: lines > 1 && i === lines - 1 ? "60%" : typeof width === "number" ? width + "px" : width, height: height + "px", borderRadius: radius } })))));
}
/* ---------- EmptyState ---------- */
function EmptyState({ icon = "search", title, children, action, className }) {
    return (React.createElement("div", { className: cx("sw-empty", className) },
        React.createElement("span", { className: "sw-empty__icon", "aria-hidden": "true" },
            React.createElement(Icon, { name: icon, size: 20 })),
        React.createElement("p", { className: "sw-empty__title" }, title),
        children ? React.createElement("div", { className: "sw-empty__text" }, children) : null,
        action ? React.createElement("div", { className: "sw-empty__action" }, action) : null));
}
/* ---------- Drawer (modal side panel) ---------- */
function Drawer({ open, onClose, title, description, children, footer, closeLabel = "Close", size = "md" }) {
    const ref = useRef(null);
    const opener = useRef(null);
    const ids = useFieldIds();
    useEffect(() => {
        const d = ref.current;
        if (!d)
            return;
        if (open && !d.open) {
            opener.current = document.activeElement;
            d.showModal();
        }
        else if (!open && d.open)
            d.close();
        if (!open && opener.current && opener.current.focus) {
            opener.current.focus();
            opener.current = null;
        }
    }, [open]);
    return (React.createElement("dialog", { ref: ref, className: cx("sw-drawer", "sw-drawer--" + size), "aria-labelledby": ids.id + "-t", "aria-describedby": description ? ids.id + "-d" : undefined, onCancel: (e) => { e.preventDefault(); onClose && onClose(); }, onClick: (e) => { if (e.target === ref.current)
            onClose && onClose(); } },
        React.createElement("div", { className: "sw-drawer__inner" },
            React.createElement("header", { className: "sw-drawer__header" },
                React.createElement("div", null,
                    React.createElement("h2", { id: ids.id + "-t", className: "sw-drawer__title" }, title),
                    description ? React.createElement("p", { id: ids.id + "-d", className: "sw-drawer__desc" }, description) : null),
                React.createElement(IconButton, { icon: "x", label: closeLabel, size: "sm", onClick: () => onClose && onClose() })),
            React.createElement("div", { className: "sw-drawer__body" }, children),
            footer ? React.createElement("footer", { className: "sw-drawer__footer" }, footer) : null)));
}
/* ---------- Toaster (controlled notifications) ---------- */
function ToastItem({ t, onDismiss }) {
    const timer = useRef(null);
    const start = () => { clearTimeout(timer.current); if (t.duration !== 0)
        timer.current = setTimeout(() => onDismiss(t.id), t.duration || 5000); };
    const stop = () => clearTimeout(timer.current);
    useEffect(() => { start(); return stop; }, []);
    return (React.createElement("li", { className: cx("sw-toast", "sw-toast--" + (t.tone || "info")), onPointerEnter: stop, onPointerLeave: start, onFocus: stop, onBlur: start },
        React.createElement(Icon, { name: TONE_ICON[t.tone || "info"] || "info", className: "sw-toast__icon" }),
        React.createElement("div", { className: "sw-toast__body" },
            t.title ? React.createElement("p", { className: "sw-toast__title" }, t.title) : null,
            t.message ? React.createElement("p", { className: "sw-toast__text" }, t.message) : null),
        t.action ? React.createElement(Button, { size: "sm", variant: "quiet", onClick: () => { t.action.onClick(); onDismiss(t.id); } }, t.action.label) : null,
        React.createElement(IconButton, { icon: "x", label: "Dismiss notification", size: "sm", onClick: () => onDismiss(t.id) })));
}
function Toaster({ toasts, onDismiss, label = "Notifications" }) {
    return (React.createElement("section", { "aria-label": label, className: "sw-toaster" },
        React.createElement("ol", { role: "status", "aria-live": "polite", "aria-relevant": "additions", className: "sw-toaster__list" }, toasts.map((t) => React.createElement(ToastItem, { key: t.id, t: t, onDismiss: onDismiss })))));
}
/* ---------- DataTable ---------- */
function DataTable({ caption, columns, rows, rowKey = "id", rowLabel, searchKeys, searchPlaceholder = "Search", filters = [], toolbarEnd, selectable = false, bulkActions, rowActions, renderExpanded, defaultSort, pageSize: initialPageSize = 10, pageSizeOptions = [10, 25, 50], loading = false, emptyTitle = "No results", emptyText = "Try another search or clear the filters.", itemLabel = "rows", className, serverSide = false, total, onQueryChange, virtualize, }) {
    const ids = useFieldIds();
    const [q, setQ] = useState("");
    const [active, setActive] = useState({}); // filterId -> array of values
    const [sort, setSort] = useState(defaultSort || null);
    const [hidden, setHidden] = useState(() => new Set(columns.filter((c) => c.defaultHidden).map((c) => c.key)));
    const [density, setDensity] = useState("comfortable");
    const [selected, setSelected] = useState(() => new Set());
    const [expanded, setExpanded] = useState(() => new Set());
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(initialPageSize);
    const labelOf = rowLabel || ((r) => String(r[columns[0].key]));
    const filtered = useMemo(() => {
        if (serverSide)
            return rows;
        const needle = q.trim().toLowerCase();
        return rows.filter((r) => {
            if (needle && searchKeys && !searchKeys.some((k) => { var _a; return String((_a = r[k]) !== null && _a !== void 0 ? _a : "").toLowerCase().includes(needle); }))
                return false;
            return filters.every((f) => { const vals = active[f.id]; return !vals || vals.length === 0 || vals.includes(String(r[f.id])); });
        });
    }, [rows, q, active, searchKeys, filters]);
    const sorted = useMemo(() => {
        if (!sort || serverSide)
            return filtered;
        const col = columns.find((c) => c.key === sort.key);
        const get = col && col.sortValue ? col.sortValue : (r) => r[sort.key];
        return [...filtered].sort((a, b) => {
            const x = get(a), y = get(b);
            const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
            return sort.direction === "desc" ? -r : r;
        });
    }, [filtered, sort, columns]);
    const count = serverSide ? (total || 0) : sorted.length;
    const pageCount = virtualize ? 1 : Math.max(1, Math.ceil(count / pageSize));
    const safePage = Math.min(page, pageCount);
    const pageRows = serverSide ? rows : virtualize ? sorted : sorted.slice((safePage - 1) * pageSize, safePage * pageSize);
    useEffect(() => { setPage(1); }, [q, active, pageSize]);
    // server side: report the query (search waits 250ms after typing stops)
    const [debQ, setDebQ] = useState(q);
    useEffect(() => { if (!serverSide)
        return; const t = setTimeout(() => setDebQ(q), 250); return () => clearTimeout(t); }, [q, serverSide]);
    useEffect(() => { if (serverSide && onQueryChange)
        onQueryChange({ search: debQ.trim(), filters: active, sort, page: safePage, pageSize }); }, [serverSide, debQ, active, sort, safePage, pageSize]);
    // virtualization: render only the rows in view (fixed row height, measured from the first row)
    const scroller = useRef(null);
    const [scrollTop, setScrollTop] = useState(0);
    const [rowH, setRowH] = useState(density === "compact" ? 33 : 45);
    useLayoutEffect(() => {
        if (!virtualize || !scroller.current)
            return;
        const tr = scroller.current.querySelector("tbody tr[data-row]");
        if (tr && tr.offsetHeight)
            setRowH(tr.offsetHeight);
    }, [virtualize, density, pageRows.length]);
    const vHeight = virtualize ? virtualize.height || 480 : 0;
    const vFrom = virtualize ? Math.max(0, Math.floor(scrollTop / rowH) - 8) : 0;
    const vTo = virtualize ? Math.min(pageRows.length, Math.ceil((scrollTop + vHeight) / rowH) + 8) : pageRows.length;
    const drawRows = virtualize ? pageRows.slice(vFrom, vTo) : pageRows;
    const visible = columns.filter((c) => !hidden.has(c.key));
    const pageKeys = (virtualize ? sorted : pageRows).map((r) => r[rowKey]);
    const pageSelected = pageKeys.filter((k) => selected.has(k)).length;
    const allOnPage = pageKeys.length > 0 && pageSelected === pageKeys.length;
    const someOnPage = pageSelected > 0 && !allOnPage;
    const selectedRows = rows.filter((r) => selected.has(r[rowKey]));
    const toggleRow = (k) => setSelected((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });
    const togglePage = () => setSelected((s) => { const n = new Set(s); pageKeys.forEach((k) => (allOnPage ? n.delete(k) : n.add(k))); return n; });
    const clearSel = () => setSelected(new Set());
    const toggleSort = (key) => setSort((s) => (s && s.key === key && s.direction === "asc" ? { key, direction: "desc" } : { key, direction: "asc" }));
    const setFilter = (id, value, on) => setActive((a) => { const cur = new Set(a[id] || []); on ? cur.add(value) : cur.delete(value); return { ...a, [id]: Array.from(cur) }; });
    const activeChips = filters.flatMap((f) => (active[f.id] || []).map((v) => ({ f, v, label: (f.options.find((o) => String(o.value) === v) || {}).label || v })));
    const canExpand = renderExpanded && !virtualize;
    const extraCols = (selectable ? 1 : 0) + (canExpand ? 1 : 0) + (rowActions ? 1 : 0);
    const selectAllCb = useRef(null);
    useEffect(() => { if (selectAllCb.current)
        selectAllCb.current.indeterminate = someOnPage; }, [someOnPage, pageRows.length]);
    return (React.createElement("div", { className: cx("sw-dt", "sw-dt--" + density, className) },
        React.createElement("div", { className: "sw-dt__toolbar" },
            searchKeys ? React.createElement(SearchField, { label: "Search " + itemLabel, hideLabel: true, placeholder: searchPlaceholder, value: q, onChange: setQ, size: "sm", className: "sw-dt__search" }) : null,
            React.createElement("div", { className: "sw-dt__tools" },
                filters.map((f) => (React.createElement(Menu, { key: f.id, label: f.label + ((active[f.id] || []).length ? ` (${active[f.id].length})` : ""), icon: "filter", size: "sm", items: f.options.map((o) => ({ id: String(o.value), type: "checkbox", label: o.label, checked: (active[f.id] || []).includes(String(o.value)), onSelect: (on) => setFilter(f.id, String(o.value), on) })) }))),
                React.createElement(Menu, { label: "View", icon: "sliders", size: "sm", align: "end", items: [
                        { type: "label", label: "Columns" },
                        ...columns.filter((c) => c.hideable !== false).map((c) => ({ id: "col-" + c.key, type: "checkbox", label: c.header, checked: !hidden.has(c.key),
                            onSelect: (on) => setHidden((h) => { const n = new Set(h); on ? n.delete(c.key) : n.add(c.key); return n; }) })),
                        { type: "separator" }, { type: "label", label: "Row height" },
                        { id: "d-comfortable", type: "radio", label: "Comfortable", checked: density === "comfortable", onSelect: () => setDensity("comfortable") },
                        { id: "d-compact", type: "radio", label: "Compact", checked: density === "compact", onSelect: () => setDensity("compact") },
                    ] }),
                toolbarEnd)),
        activeChips.length ? (React.createElement("div", { className: "sw-dt__chips", "aria-label": "Active filters", role: "group" },
            activeChips.map(({ f, v, label }) => React.createElement(Chip, { key: f.id + v, onRemove: () => setFilter(f.id, v, false), removeLabel: `Remove filter ${f.label}: ${label}` },
                f.label,
                ": ",
                label)),
            React.createElement(Button, { size: "sm", variant: "quiet", onClick: () => setActive({}) }, "Clear all"))) : null,
        selectable && selected.size ? (React.createElement("div", { className: "sw-dt__bulk", role: "region", "aria-label": "Bulk actions" },
            React.createElement("span", { className: "sw-dt__bulk-count" },
                selected.size,
                " selected"),
            bulkActions ? bulkActions(selectedRows, clearSel) : null,
            React.createElement(Button, { size: "sm", variant: "quiet", onClick: clearSel }, "Clear selection"))) : null,
        React.createElement("p", { className: "sw-sr-only", "aria-live": "polite" }, loading ? "Loading" : `${count.toLocaleString("en-US")} ${itemLabel} found${selected.size ? `, ${selected.size} selected` : ""}`),
        React.createElement("div", { ref: scroller, className: cx("sw-table-wrap", virtualize && "is-virtual"), tabIndex: 0, role: "region", "aria-label": typeof caption === "string" ? caption : undefined, "aria-busy": loading || undefined, style: virtualize ? { maxHeight: vHeight + "px" } : undefined, onScroll: virtualize ? (e) => setScrollTop(e.currentTarget.scrollTop) : undefined },
            React.createElement("table", { className: "sw-table", "aria-rowcount": virtualize ? pageRows.length + 1 : undefined },
                React.createElement("caption", { className: "sw-sr-only" }, caption),
                React.createElement("thead", null,
                    React.createElement("tr", null,
                        selectable ? (React.createElement("th", { scope: "col", className: "sw-dt__cell-check" },
                            React.createElement("span", { className: "sw-check__box" },
                                React.createElement("input", { ref: selectAllCb, type: "checkbox", className: "sw-check__input", "aria-label": `Select all ${itemLabel} on this page`, checked: allOnPage, onChange: togglePage, disabled: !pageRows.length }),
                                React.createElement(Icon, { name: "check", className: "sw-check__mark sw-check__mark--check", strokeWidth: 2.5 }),
                                React.createElement(Icon, { name: "minus", className: "sw-check__mark sw-check__mark--mixed", strokeWidth: 2.5 })))) : null,
                        canExpand ? React.createElement("th", { scope: "col", className: "sw-dt__cell-icon" },
                            React.createElement("span", { className: "sw-sr-only" }, "Details")) : null,
                        visible.map((c) => {
                            const on = sort && sort.key === c.key;
                            return (React.createElement("th", { key: c.key, scope: "col", className: cx(c.align === "end" && "is-end"), "aria-sort": on ? (sort.direction === "asc" ? "ascending" : "descending") : c.sortable ? "none" : undefined }, c.sortable ? (React.createElement("button", { type: "button", className: "sw-table__sort", onClick: () => toggleSort(c.key) },
                                c.header,
                                React.createElement(Icon, { name: on ? (sort.direction === "asc" ? "arrow-up" : "arrow-down") : "sort", size: 14, className: on ? "" : "sw-table__sort-idle" }))) : c.header));
                        }),
                        rowActions ? React.createElement("th", { scope: "col", className: "sw-dt__cell-icon" },
                            React.createElement("span", { className: "sw-sr-only" }, "Actions")) : null)),
                React.createElement("tbody", null, loading ? Array.from({ length: Math.min(pageSize, 5) }, (_, i) => (React.createElement("tr", { key: "sk" + i }, Array.from({ length: visible.length + extraCols }, (_, j) => React.createElement("td", { key: j },
                    React.createElement(Skeleton, { width: j === 0 && selectable ? 18 : "80%" })))))) : pageRows.length === 0 ? (React.createElement("tr", null,
                    React.createElement("td", { colSpan: visible.length + extraCols },
                        React.createElement(EmptyState, { title: emptyTitle, action: activeChips.length || q ? React.createElement(Button, { size: "sm", onClick: () => { setQ(""); setActive({}); } }, "Clear search and filters") : null }, emptyText)))) : (virtualize && vFrom > 0 ? [React.createElement("tr", { key: "pad-top", "aria-hidden": "true", className: "sw-dt__pad" },
                        React.createElement("td", { colSpan: visible.length + extraCols, style: { height: vFrom * rowH + "px" } }))] : []).concat(drawRows.map((r, idx) => {
                    const k = r[rowKey], isSel = selected.has(k), isExp = !virtualize && expanded.has(k), name = labelOf(r);
                    return (React.createElement(React.Fragment, { key: k },
                        React.createElement("tr", { className: cx(isSel && "is-selected"), "data-row": "", "aria-rowindex": virtualize ? vFrom + idx + 2 : undefined },
                            selectable ? (React.createElement("td", { className: "sw-dt__cell-check" },
                                React.createElement("span", { className: "sw-check__box" },
                                    React.createElement("input", { type: "checkbox", className: "sw-check__input", "aria-label": `Select ${name}`, checked: isSel, onChange: () => toggleRow(k) }),
                                    React.createElement(Icon, { name: "check", className: "sw-check__mark sw-check__mark--check", strokeWidth: 2.5 })))) : null,
                            canExpand ? (React.createElement("td", { className: "sw-dt__cell-icon" },
                                React.createElement("button", { type: "button", className: "sw-dt__expand", "aria-expanded": isExp, "aria-controls": ids.id + "-x-" + k, "aria-label": `Details for ${name}`, onClick: () => setExpanded((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; }) },
                                    React.createElement(Icon, { name: "chevron-right", size: 16 })))) : null,
                            visible.map((c, i) => {
                                const content = c.render ? c.render(r) : r[c.key];
                                const cls = cx(c.align === "end" && "is-end", c.numeric && "is-num");
                                return i === 0 ? React.createElement("th", { key: c.key, scope: "row", className: cls }, content) : React.createElement("td", { key: c.key, className: cls }, content);
                            }),
                            rowActions ? React.createElement("td", { className: "sw-dt__cell-icon" },
                                React.createElement(Menu, { label: `Actions for ${name}`, iconOnly: true, size: "sm", align: "end", items: rowActions(r) })) : null),
                        renderExpanded && isExp ? (React.createElement("tr", { className: "sw-dt__expanded", id: ids.id + "-x-" + k },
                            React.createElement("td", { colSpan: visible.length + extraCols }, renderExpanded(r)))) : null));
                })).concat(virtualize && vTo < pageRows.length ? [React.createElement("tr", { key: "pad-bottom", "aria-hidden": "true", className: "sw-dt__pad" },
                        React.createElement("td", { colSpan: visible.length + extraCols, style: { height: (pageRows.length - vTo) * rowH + "px" } }))] : [])))),
        virtualize ? React.createElement("p", { className: "sw-pager__summary" },
            count.toLocaleString("en-US"),
            " ",
            itemLabel,
            " \u00B7 scroll to see more") :
            React.createElement(Pagination, { page: safePage, pageCount: pageCount, onChange: setPage, total: count, pageSize: pageSize, pageSizeOptions: pageSizeOptions, onPageSizeChange: setPageSize, itemLabel: itemLabel, label: `${typeof caption === "string" ? caption : "Table"} pages` })));
}
/* ======================================================================
   v0.3: Popover, Combobox, Slider, FileUpload, DatePicker
   ====================================================================== */
/* Fixed position next to a trigger, flipping above when there's no room below. */
function useAnchoredPosition(open, anchorRef, panelRef, align = "start", gap = 4) {
    const [pos, setPos] = useState(null);
    const place = useCallback(() => {
        const a = anchorRef.current, p = panelRef.current;
        if (!a || !p)
            return;
        const r = a.getBoundingClientRect(), ph = p.offsetHeight, pw = p.offsetWidth;
        const below = window.innerHeight - r.bottom >= ph + gap + 8 || r.top < ph + gap + 8;
        let left = align === "end" ? r.right - pw : r.left;
        left = Math.max(8, Math.min(left, window.innerWidth - pw - 8));
        setPos({ top: below ? r.bottom + gap : Math.max(8, r.top - ph - gap), left });
    }, [align, gap]);
    useLayoutEffect(() => {
        if (!open) {
            setPos(null);
            return;
        }
        place();
        window.addEventListener("resize", place);
        window.addEventListener("scroll", place, true);
        return () => { window.removeEventListener("resize", place); window.removeEventListener("scroll", place, true); };
    }, [open, place]);
    return [pos ? { top: pos.top + "px", left: pos.left + "px" } : { top: "0px", left: "0px", opacity: 0 }, place];
}
function useDismiss(open, refs, onClose) {
    useEffect(() => {
        if (!open)
            return;
        const down = (e) => { if (!refs.some((r) => r.current && r.current.contains(e.target)))
            onClose(false); };
        document.addEventListener("pointerdown", down);
        return () => document.removeEventListener("pointerdown", down);
    }, [open]);
}
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
/* ---------- Popover (non-modal dialog) ---------- */
function Popover({ label, icon, iconOnly = false, variant = "secondary", size = "md", title, children, align = "start", width = 320, className }) {
    const ids = useFieldIds();
    const [open, setOpen] = useState(false);
    const trigger = useRef(null), panel = useRef(null);
    const [style] = useAnchoredPosition(open, trigger, panel, align, 6);
    const close = (refocus) => { setOpen(false); if (refocus && trigger.current)
        trigger.current.focus(); };
    useDismiss(open, [trigger, panel], close);
    useEffect(() => {
        if (!open || !panel.current)
            return;
        const first = panel.current.querySelector(FOCUSABLE);
        (first || panel.current).focus();
    }, [open]);
    const T = iconOnly ? IconButton : Button;
    const tProps = iconOnly ? { icon: icon || "help", label, variant: variant === "secondary" ? "quiet" : variant } : { iconStart: icon, variant, children: label };
    return (React.createElement("span", { className: cx("sw-popover", className) },
        React.createElement(T, { ref: trigger, size: size, ...tProps, "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? ids.id : undefined, onClick: () => setOpen((o) => !o) }),
        open ? (React.createElement("div", { ref: panel, id: ids.id, role: "dialog", "aria-labelledby": title ? ids.id + "-t" : undefined, "aria-label": title ? undefined : label, tabIndex: -1, className: "sw-popover__panel", style: { ...style, width: `min(${width}px, calc(100vw - 16px))` }, onKeyDown: (e) => { if (e.key === "Escape") {
                e.stopPropagation();
                close(true);
            } }, onBlur: (e) => { if (!panel.current.contains(e.relatedTarget) && e.relatedTarget !== trigger.current && e.relatedTarget)
                close(false); } },
            title ? React.createElement("p", { id: ids.id + "-t", className: "sw-popover__title" }, title) : null,
            React.createElement("div", { className: "sw-popover__body" }, typeof children === "function" ? children(() => close(true)) : children))) : null));
}
/* ---------- Combobox (single or multiple, filter as you type) ---------- */
function Combobox({ label, options, value, defaultValue, onChange, multiple = false, placeholder, hint, error, required, emptyText = "No matches", id, className, size = "md" }) {
    const ids = useFieldIds(id);
    const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
    const [sel, setSel] = useControlled(value, defaultValue !== undefined ? defaultValue : multiple ? [] : null, onChange);
    const selected = multiple ? sel || [] : sel;
    const labelOf = (v) => (opts.find((o) => o.value === v) || {}).label || "";
    const [text, setText] = useState(multiple ? "" : labelOf(selected));
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const [typed, setTyped] = useState(false);
    const input = useRef(null), list = useRef(null), wrap = useRef(null);
    useEffect(() => { if (!multiple && !open)
        setText(labelOf(selected)); }, [selected, open]);
    const needle = typed ? text.trim().toLowerCase() : "";
    const shown = opts.filter((o) => !needle || o.label.toLowerCase().includes(needle) || (o.description || "").toLowerCase().includes(needle));
    useEffect(() => { setActive(0); }, [text]);
    useEffect(() => { const el = list.current && list.current.querySelector('[data-active="true"]'); el && el.scrollIntoView({ block: "nearest" }); }, [active, open]);
    useDismiss(open, [wrap], () => setOpen(false));
    const isSel = (v) => (multiple ? selected.includes(v) : selected === v);
    const choose = (o) => {
        if (!o || o.disabled)
            return;
        if (multiple) {
            setSel(isSel(o.value) ? selected.filter((v) => v !== o.value) : [...selected, o.value]);
            setText("");
            setTyped(false);
        }
        else {
            setSel(o.value);
            setText(o.label);
            setTyped(false);
            setOpen(false);
        }
    };
    const onKey = (e) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            if (!open)
                setOpen(true);
            else
                setActive((i) => Math.min(shown.length - 1, i + 1));
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (open)
                setActive((i) => Math.max(0, i - 1));
        }
        else if (e.key === "Enter") {
            if (open && shown[active]) {
                e.preventDefault();
                choose(shown[active]);
            }
        }
        else if (e.key === "Escape") {
            if (open) {
                e.preventDefault();
                e.stopPropagation();
                setOpen(false);
                if (!multiple) {
                    setText(labelOf(selected));
                    setTyped(false);
                }
            }
            else if (text) {
                e.preventDefault();
                setText("");
                if (!multiple)
                    setSel(null);
            }
        }
        else if (e.key === "Backspace" && multiple && !text && selected.length) {
            setSel(selected.slice(0, -1));
        }
        else if (e.key === "Tab" && open)
            setOpen(false);
    };
    const optId = (i) => ids.id + "-o-" + i;
    return (React.createElement("div", { className: cx("sw-field", "sw-combo", className), ref: wrap },
        React.createElement("label", { id: ids.id + "-l", htmlFor: ids.id, className: "sw-field__label" },
            React.createElement(LabelText, { required: required }, label)),
        React.createElement("div", { className: "sw-combo__anchor" },
            React.createElement("div", { className: cx("sw-combo__box", "sw-input", "sw-input--" + size, error && "is-invalid", multiple && "is-multi"), onClick: () => input.current && input.current.focus() },
                multiple ? selected.map((v) => React.createElement(Chip, { key: v, onRemove: () => setSel(selected.filter((x) => x !== v)), removeLabel: `Remove ${labelOf(v)}` }, labelOf(v))) : null,
                React.createElement("input", { ref: input, id: ids.id, type: "text", role: "combobox", autoComplete: "off", className: "sw-combo__input", "aria-expanded": open, "aria-controls": ids.id + "-list", "aria-autocomplete": "list", required: required && (!multiple ? !selected : !selected.length), "aria-activedescendant": open && shown[active] ? optId(active) : undefined, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(ids, hint, error), placeholder: multiple && selected.length ? "" : placeholder, value: text, onChange: (e) => { setText(e.target.value); setTyped(true); setOpen(true); }, onFocus: () => { }, onKeyDown: onKey }),
                !multiple && selected ? React.createElement("button", { type: "button", tabIndex: -1, "aria-hidden": "true", className: "sw-combo__clear", onMouseDown: (e) => e.preventDefault(), onClick: () => { setSel(null); setText(""); input.current.focus(); } },
                    React.createElement(Icon, { name: "x", size: 14 })) : null,
                React.createElement("button", { type: "button", tabIndex: -1, "aria-hidden": "true", className: "sw-combo__toggle", onMouseDown: (e) => e.preventDefault(), onClick: () => { setOpen((o) => !o); input.current.focus(); } },
                    React.createElement(Icon, { name: "chevron-down" }))),
            React.createElement("ul", { ref: list, id: ids.id + "-list", role: "listbox", "aria-labelledby": ids.id + "-l", "aria-multiselectable": multiple || undefined, hidden: !open, className: "sw-combo__list" }, shown.length === 0 ? React.createElement("li", { className: "sw-combo__empty", role: "presentation" }, emptyText) : shown.map((o, i) => (React.createElement("li", { key: o.value, id: optId(i), role: "option", "aria-selected": isSel(o.value), "aria-disabled": o.disabled || undefined, "data-active": i === active, className: "sw-combo__option", onMouseDown: (e) => e.preventDefault(), onClick: () => choose(o), onMouseMove: () => setActive(i) },
                React.createElement("span", { className: "sw-combo__check", "aria-hidden": "true" }, isSel(o.value) ? React.createElement(Icon, { name: "check", size: 14, strokeWidth: 2 }) : null),
                React.createElement("span", { className: "sw-combo__text" },
                    React.createElement("span", null, o.label),
                    o.description ? React.createElement("span", { className: "sw-combo__desc" }, o.description) : null)))))),
        React.createElement("p", { className: "sw-sr-only", "aria-live": "polite" }, open && typed ? (shown.length ? `${shown.length} ${shown.length === 1 ? "option" : "options"}` : emptyText) : ""),
        React.createElement(FieldMessages, { ids: ids, hint: hint, error: error })));
}
/* ---------- Slider (single value or range) ---------- */
function Slider({ label, min = 0, max = 100, step = 1, value, defaultValue, onChange, formatValue = (v) => String(v), hint, showValue = true, id, className }) {
    const ids = useFieldIds(id);
    const isRange = Array.isArray(value !== undefined ? value : defaultValue);
    const [v, setV] = useControlled(value, defaultValue !== undefined ? defaultValue : min, onChange);
    const lo = isRange ? v[0] : min, hi = isRange ? v[1] : v;
    const pct = (x) => ((x - min) / (max - min)) * 100;
    const shownText = isRange ? `${formatValue(lo)} – ${formatValue(hi)}` : formatValue(hi);
    return (React.createElement("div", { className: cx("sw-field", "sw-slider", className), role: isRange ? "group" : undefined, "aria-labelledby": isRange ? ids.id + "-l" : undefined },
        React.createElement("div", { className: "sw-slider__top" },
            isRange ? React.createElement("span", { id: ids.id + "-l", className: "sw-field__label" }, label) : React.createElement("label", { htmlFor: ids.id, className: "sw-field__label" }, label),
            showValue ? React.createElement("span", { className: "sw-slider__value", "aria-hidden": "true" }, shownText) : null),
        React.createElement("div", { className: cx("sw-slider__track", isRange && "is-range"), style: { "--lo": pct(lo) + "%", "--hi": pct(hi) + "%" } }, isRange ? (React.createElement(React.Fragment, null,
            React.createElement("input", { type: "range", min: min, max: max, step: step, value: lo, "aria-label": `Minimum ${label}`, "aria-valuetext": formatValue(lo), "aria-describedby": hint ? ids.hint : undefined, onChange: (e) => setV([Math.min(Number(e.target.value), hi), hi]) }),
            React.createElement("input", { type: "range", min: min, max: max, step: step, value: hi, "aria-label": `Maximum ${label}`, "aria-valuetext": formatValue(hi), "aria-describedby": hint ? ids.hint : undefined, onChange: (e) => setV([lo, Math.max(Number(e.target.value), lo)]) }))) : (React.createElement("input", { id: ids.id, type: "range", min: min, max: max, step: step, value: hi, "aria-valuetext": formatValue(hi), "aria-describedby": hint ? ids.hint : undefined, onChange: (e) => setV(Number(e.target.value)) }))),
        hint ? React.createElement("p", { id: ids.hint, className: "sw-field__hint" }, hint) : null));
}
/* ---------- FileUpload ---------- */
const fmtSize = (b) => (b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(0) + " KB" : (b / 1048576).toFixed(1) + " MB");
function FileUpload({ label, hint, accept, multiple = false, maxSize, files = [], onFiles, onRemove, className }) {
    const ids = useFieldIds();
    const input = useRef(null);
    const [drag, setDrag] = useState(false);
    const [rejected, setRejected] = useState([]);
    const exts = accept ? accept.split(",").map((s) => s.trim().toLowerCase()) : null;
    const okType = (f) => !exts || exts.some((a) => (a.startsWith(".") ? f.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? f.type.startsWith(a.slice(0, -1)) : f.type === a));
    const take = (list) => {
        const arr = Array.from(list || []).slice(0, multiple ? undefined : 1), good = [], bad = [];
        arr.forEach((f) => {
            if (!okType(f))
                bad.push(`${f.name} isn’t an accepted file type (use ${accept}).`);
            else if (maxSize && f.size > maxSize)
                bad.push(`${f.name} is larger than the ${fmtSize(maxSize)} limit.`);
            else
                good.push(f);
        });
        setRejected(bad);
        if (good.length && onFiles)
            onFiles(good);
    };
    return (React.createElement("div", { className: cx("sw-field", "sw-upload", className) },
        React.createElement("span", { id: ids.id + "-l", className: "sw-field__label" }, label),
        React.createElement("div", { className: cx("sw-upload__zone", drag && "is-drag"), onDragOver: (e) => { e.preventDefault(); setDrag(true); }, onDragLeave: () => setDrag(false), onDrop: (e) => { e.preventDefault(); setDrag(false); take(e.dataTransfer.files); } },
            React.createElement("span", { className: "sw-upload__icon", "aria-hidden": "true" },
                React.createElement(Icon, { name: "upload", size: 20 })),
            React.createElement("p", { className: "sw-upload__text" },
                React.createElement("span", { className: "sw-upload__drop" },
                    "Drag ",
                    multiple ? "files" : "a file",
                    " here, or")),
            React.createElement(Button, { size: "sm", onClick: () => input.current && input.current.click(), "aria-describedby": cx(ids.id + "-l", hint && ids.hint) },
                "Choose ",
                multiple ? "files" : "a file"),
            React.createElement("input", { ref: input, type: "file", accept: accept, multiple: multiple, tabIndex: -1, "aria-hidden": "true", className: "sw-sr-only", onChange: (e) => { take(e.target.files); e.target.value = ""; } }),
            hint ? React.createElement("p", { id: ids.hint, className: "sw-field__hint" }, hint) : null),
        React.createElement("div", { role: "alert" }, rejected.length ? React.createElement("ul", { className: "sw-upload__errors" }, rejected.map((r) => React.createElement("li", { key: r, className: "sw-field__error" },
            React.createElement(Icon, { name: "alert-circle" }),
            r))) : null),
        files.length ? (React.createElement("ul", { className: "sw-upload__list", "aria-label": "Files" }, files.map((f) => (React.createElement("li", { key: f.id, className: "sw-upload__file" },
            React.createElement(Icon, { name: "file", className: "sw-upload__ficon" }),
            React.createElement("div", { className: "sw-upload__meta" },
                React.createElement("p", { className: "sw-upload__name" }, f.name),
                f.status === "uploading" ? React.createElement(Progress, { label: React.createElement("span", { className: "sw-sr-only" },
                        "Uploading ",
                        f.name), value: f.progress || 0, valueText: `${Math.round(f.progress || 0)}%` })
                    : React.createElement("p", { className: "sw-field__hint" },
                        fmtSize(f.size),
                        f.status === "error" ? null : f.note ? " · " + f.note : ""),
                f.status === "error" ? React.createElement("p", { className: "sw-field__error" },
                    React.createElement(Icon, { name: "alert-circle" }),
                    f.error || "Upload failed.") : null),
            f.status === "done" ? React.createElement(Badge, { tone: "success" }, "Uploaded") : null,
            onRemove ? React.createElement(IconButton, { icon: "x", label: `Remove ${f.name}`, size: "sm", onClick: () => onRemove(f.id) }) : null))))) : null));
}
/* ---------- DatePicker (single date or range, with presets) ---------- */
const pad2 = (n) => String(n).padStart(2, "0");
const toISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const fromISO = (s) => { if (!s)
    return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d, n) => { const t = new Date(d.getFullYear(), d.getMonth() + n, 1); const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate(); return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last)); };
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function datePresets(today = new Date()) {
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const m0 = new Date(t.getFullYear(), t.getMonth(), 1);
    return [
        { label: "Last 7 days", start: toISO(addDays(t, -6)), end: toISO(t) },
        { label: "Last 30 days", start: toISO(addDays(t, -29)), end: toISO(t) },
        { label: "This month", start: toISO(m0), end: toISO(t) },
        { label: "Last month", start: toISO(addMonths(m0, -1)), end: toISO(addDays(m0, -1)) },
        { label: "Year to date", start: toISO(new Date(t.getFullYear(), 0, 1)), end: toISO(t) },
    ];
}
function DatePicker({ label, mode = "range", value, defaultValue, onChange, presets, min, max, weekStartsOn = 1, locale = "en-GB", placeholder, hint, error, required, id, className, today }) {
    const ids = useFieldIds(id);
    const [val, setVal] = useControlled(value, defaultValue !== undefined ? defaultValue : mode === "range" ? { start: null, end: null } : null, onChange);
    const start = mode === "range" ? fromISO(val && val.start) : fromISO(val), end = mode === "range" ? fromISO(val && val.end) : null;
    const now = today ? fromISO(today) : new Date();
    const [open, setOpen] = useState(false);
    const [focus, setFocus] = useState(start || now);
    const [anchor, setAnchor] = useState(null); // first click of a range
    const trigger = useRef(null), panel = useRef(null), grid = useRef(null);
    const [style] = useAnchoredPosition(open, trigger, panel, "start", 6);
    const minD = fromISO(min), maxD = fromISO(max);
    const disabled = (d) => (minD && d < minD) || (maxD && d > maxD);
    const fmt = (d, opts) => d.toLocaleDateString(locale, opts);
    const long = (d) => fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const short = (d) => fmt(d, { day: "numeric", month: "short", year: "numeric" });
    const display = mode === "range" ? (start && end ? `${short(start)} – ${short(end)}` : start ? `${short(start)} – …` : "") : start ? short(start) : "";
    const close = (refocus) => { setOpen(false); setAnchor(null); if (refocus && trigger.current)
        trigger.current.focus(); };
    useDismiss(open, [trigger, panel], close);
    useEffect(() => { if (open) {
        setFocus(start || now);
    } }, [open]);
    useEffect(() => {
        if (!open || !grid.current)
            return;
        const b = grid.current.querySelector('[data-focus="true"]');
        b && b.focus({ preventScroll: true });
    }, [focus, open]);
    const pick = (d) => {
        if (disabled(d))
            return;
        if (mode === "single") {
            setVal(toISO(d));
            close(true);
            return;
        }
        if (!anchor) {
            setAnchor(d);
            setVal({ start: toISO(d), end: null });
            return;
        }
        const [a, b] = d < anchor ? [d, anchor] : [anchor, d];
        setVal({ start: toISO(a), end: toISO(b) });
        close(true);
    };
    const onGridKey = (e) => {
        const k = e.key;
        let n = null;
        if (k === "ArrowLeft")
            n = addDays(focus, -1);
        else if (k === "ArrowRight")
            n = addDays(focus, 1);
        else if (k === "ArrowUp")
            n = addDays(focus, -7);
        else if (k === "ArrowDown")
            n = addDays(focus, 7);
        else if (k === "PageUp")
            n = addMonths(focus, e.shiftKey ? -12 : -1);
        else if (k === "PageDown")
            n = addMonths(focus, e.shiftKey ? 12 : 1);
        else if (k === "Home")
            n = addDays(focus, -((focus.getDay() - weekStartsOn + 7) % 7));
        else if (k === "End")
            n = addDays(focus, 6 - ((focus.getDay() - weekStartsOn + 7) % 7));
        else if (k === "Enter" || k === " ") {
            e.preventDefault();
            pick(focus);
            return;
        }
        if (n) {
            e.preventDefault();
            setFocus(n);
        }
    };
    // month grid
    const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
    const lead = (first.getDay() - weekStartsOn + 7) % 7;
    const gridStart = addDays(first, -lead);
    const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(gridStart, w * 7 + i)));
    const dayNames = Array.from({ length: 7 }, (_, i) => addDays(gridStart, i));
    const inRange = (d) => start && end && d >= start && d <= end;
    const presetList = mode === "range" ? (presets || datePresets(now)) : null;
    return (React.createElement("div", { className: cx("sw-field", "sw-date", className) },
        React.createElement("span", { id: ids.id + "-l", className: "sw-field__label" },
            React.createElement(LabelText, { required: required }, label)),
        React.createElement("button", { ref: trigger, id: ids.id, type: "button", className: cx("sw-input", "sw-date__trigger", !display && "is-empty"), "aria-haspopup": "dialog", "aria-expanded": open, "aria-labelledby": ids.id + "-l " + ids.id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(ids, hint, error), onClick: () => setOpen((o) => !o) },
            React.createElement(Icon, { name: "calendar" }),
            React.createElement("span", { className: "sw-date__text" }, display || placeholder || (mode === "range" ? "Choose dates" : "Choose a date"))),
        open ? (React.createElement("div", { ref: panel, role: "dialog", "aria-modal": "false", "aria-label": `${label}: choose ${mode === "range" ? "start and end dates" : "a date"}`, className: "sw-date__panel", style: style, onKeyDown: (e) => { if (e.key === "Escape") {
                e.stopPropagation();
                close(true);
            } } },
            presetList ? (React.createElement("ul", { className: "sw-date__presets", "aria-label": "Quick ranges" }, presetList.map((p) => {
                const on = val && val.start === p.start && val.end === p.end;
                return React.createElement("li", { key: p.label },
                    React.createElement("button", { type: "button", "aria-pressed": on, className: "sw-date__preset", onClick: () => { setVal({ start: p.start, end: p.end }); close(true); } }, p.label));
            }))) : null,
            React.createElement("div", { className: "sw-date__cal" },
                React.createElement("div", { className: "sw-date__head" },
                    React.createElement(IconButton, { icon: "chevron-left", label: "Previous month", size: "sm", onClick: () => setFocus(addMonths(focus, -1)) }),
                    React.createElement("p", { className: "sw-date__month", "aria-live": "polite" }, fmt(first, { month: "long", year: "numeric" })),
                    React.createElement(IconButton, { icon: "chevron-right", label: "Next month", size: "sm", onClick: () => setFocus(addMonths(focus, 1)) })),
                React.createElement("table", { ref: grid, role: "grid", className: "sw-date__grid", "aria-label": fmt(first, { month: "long", year: "numeric" }), onKeyDown: onGridKey },
                    React.createElement("thead", null,
                        React.createElement("tr", null, dayNames.map((d) => React.createElement("th", { key: d.getDay(), scope: "col", abbr: fmt(d, { weekday: "long" }) }, fmt(d, { weekday: "short" }).slice(0, 2))))),
                    React.createElement("tbody", null, weeks.map((wk, wi) => (React.createElement("tr", { key: wi }, wk.map((d) => {
                        const out = d.getMonth() !== first.getMonth(), isStart = sameDay(d, start), isEnd = sameDay(d, end), sel = mode === "single" ? sameDay(d, start) : isStart || isEnd;
                        return (React.createElement("td", { key: toISO(d), role: "gridcell", "aria-selected": sel || inRange(d) || undefined, className: cx(out && "is-out", inRange(d) && "is-range", isStart && "is-start", isEnd && "is-end", sameDay(d, now) && "is-today") },
                            React.createElement("button", { type: "button", tabIndex: sameDay(d, focus) ? 0 : -1, "data-focus": sameDay(d, focus), disabled: disabled(d), "aria-label": long(d) + (sameDay(d, now) ? ", today" : ""), "aria-current": sameDay(d, now) ? "date" : undefined, onClick: () => { setFocus(d); pick(d); } }, d.getDate())));
                    })))))),
                React.createElement("p", { className: "sw-date__help" }, mode === "range" ? (anchor ? "Now choose the end date." : "Choose the start date.") : "Use the arrow keys to move, Enter to choose.")))) : null,
        React.createElement(FieldMessages, { ids: ids, hint: hint, error: error })));
}
DatePicker.presets = datePresets;

var W=window;W.StillwaterUI=Object.assign(W.StillwaterUI||{},{Button,IconButton,TextField,Select,Checkbox,RadioGroup,Switch,Badge,Alert,Tooltip,Tabs,Dialog,Card,StatCard,Table,Progress,Icon,VisuallyHidden,SearchField,Textarea,Chip,SegmentedControl,Menu,Breadcrumbs,SideNav,Pagination,Accordion,Avatar,Skeleton,EmptyState,Drawer,Toaster,DataTable,Popover,Combobox,Slider,FileUpload,DatePicker});
})();
