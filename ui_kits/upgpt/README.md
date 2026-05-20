# UpGPT — UI Kit

A clickable recreation of the UpGPT AI thread product (the "Advance" flow in Figma).

## Screens
- **Landing** — centered composer with "What can I help you with?" prompt, agent & knowledge pickers.
- **Thread** — answer stream with reference chips + related-images row.
- **References Drawer** — right-side 400px drawer with References / Images tabs.
- **Knowledge** — library view (minimal stub).

## How to use
Open `index.html`. Click `New Thread` on the sidebar to reset. Type anything in the composer to see a fake answer stream.

## Components
- `Sidebar.jsx` — left 240px menu with logo, New-Thread button, thread list, profile.
- `Composer.jsx` — input card with agent & knowledge chip pickers and a send button.
- `Answer.jsx` — thread answer block (references bar, text body, related images, actions).
- `ReferencesDrawer.jsx` — right drawer with tabs.
- `TopBar.jsx` — thread header (title + actions).
- `app.jsx` — wires it all together.
