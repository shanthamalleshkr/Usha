
# USHA Computer Education – Static Website

## How to use
1. Unzip the archive.
2. Open `index.html` in your browser.
3. Edit contact details in the header/footer of each page (search for the phone/email strings).
4. To deploy:
   - GitHub Pages: push folder and set Pages to root.
   - Netlify/Vercel: drag-and-drop the folder.
   - cPanel/Hosting: upload all files to `public_html`.

## Optional form setup
- Formspree: create a form endpoint and replace the alert logic in `assets/main.js` with a `fetch` to the endpoint.
- Google Forms: create a form, grab the POST endpoint and input field names, then submit via `fetch`.
