# Futuretron website

Static website for Futuretron Tech India Private Limited. Built with plain HTML, CSS and JavaScript for Cloudflare Pages.

## Preview locally

Open `index.html` in a browser, or run a local static server from this directory:

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Deploy to Cloudflare Pages

1. Create a new GitHub repository and upload the contents of this folder (the `index.html` file must be at the repository root).
2. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (or `.` if the dashboard requires a relative directory).
5. Deploy. Cloudflare will provide a `*.pages.dev` preview URL.
6. In the Pages project, open **Custom domains → Set up a custom domain** and add `futuretron.in`. Follow the DNS instructions shown by Cloudflare. Add `www.futuretron.in` too if you want the www version.
7. Set the preferred canonical host (apex or www) with a redirect after both hostnames are active.

## Before public launch

- Confirm the official sales email and phone/WhatsApp number.
- Add approved product photos, real product models/specifications and warranty terms.
- Confirm company address, CIN, GSTIN and other public company details before publishing them.
- Connect a form backend (Cloudflare Worker, Formspark, Basin, etc.) if you want enquiries stored centrally. The current form prepares an email using the visitor's email app; it does not store submissions.
- Add Privacy Policy, Terms and warranty/support pages as applicable.
