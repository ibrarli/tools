# Apen Apps Tools (`tools.apenapps.com`)

A centralized, professional hub for utility tools developed by **Apen Apps**, such as Resume Builder and Visa Doc. It shares its look with the other Apen sites, [Apen UI](https://ui.apenapps.com) and [Apen Icons](https://icons.apenapps.com).

---

## 🚀 Tech Stack

*   **Framework:** Next.js (App Router)
*   **Styling:** Tailwind CSS v4
*   **Typography:** Quicksand (Headings), Plus Jakarta Sans (Body)
*   **Icons:** apen-icons

---

## 🎨 Design System Specifications

The theme tokens in `app/globals.css` are the Apen UI tokens. Keep them in sync with `packages/ui/src/styles/apen.css` in the Apen UI repository.

*   **Brand gradient:** `#F15A29` (Orange) to `#00AEEF` (Blue)
*   **Light theme:** `#F4F5F7` background, `#FFFFFF` cards
*   **Dark theme:** `#0A0A0A` background, `#171819` cards
*   **Shapes:** Pill buttons and `rounded-3xl` cards with a soft shadow
*   **Theme:** Follows the system setting until the visitor uses the toggle

---

## 📁 Repository Structure

```text
├── app/
│   ├── layout.tsx       # Fonts, metadata, theme script, navbar and footer
│   ├── page.tsx         # Home page
│   └── globals.css      # Apen theme tokens and Tailwind configuration
├── components/
│   ├── global/          # Navbar, Footer, Logo, ThemeToggle
│   └── home/            # Header, ToolBrowser, Filters, ToolCard
├── lib/
│   ├── tools.ts         # The list of tools and categories: add new tools here
│   ├── site.ts          # Site name, URL and links
│   ├── theme-script.ts  # Sets light or dark before first paint
│   └── ui.ts            # Button styles, same as the Apen UI Button
```

## 🛠️ Getting Started
### 1. Installation
Clone the repository and install dependencies:
```npm install```

### 2. Development Server
Run the local compiler pipeline:
```npm run dev```

Open http://localhost:3000 inside your engine to view the development preview.

## 3. Production Compilation

Build and optimize for server runtime execution:
```bash
npm run build
npm run start
```
