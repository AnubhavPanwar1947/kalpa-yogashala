# Kalpa Yogshala — Website

Separate project from **Pelagic Marine**. Same stack: Next.js + TypeScript + Tailwind.

## Folder

```
C:\Users\Admin\Projects\kalpa-yogshala
```

## Run locally (Windows PowerShell)

```powershell
cd C:\Users\Admin\Projects\kalpa-yogshala
npm.cmd run dev
```

Open http://localhost:3000

## Edit content first

Most text lives in **`src/lib/site-data.ts`**:

- Institute name, phone, WhatsApp, email, address
- Class schedule
- Nav links

## Pages

| URL | File |
|-----|------|
| Home | `src/app/page.tsx` |
| Classes | `src/app/classes/page.tsx` |
| About | `src/app/about/page.tsx` |
| Contact | `src/app/contact/page.tsx` |

## GitHub (do this next)

1. Create new repo on GitHub: `kalpa-yogshala`
2. In this folder:

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kalpa-yogshala.git
git add .
git commit -m "Kalpa Yogshala website v1 starter"
git push -u origin main
```

## Cursor

**File → New Window → Open Folder** → `kalpa-yogshala`

Use a **new chat** in that window for yoga work only.

## Deploy (later)

Vercel → New Project → import `kalpa-yogshala` repo → free `.vercel.app` URL.
