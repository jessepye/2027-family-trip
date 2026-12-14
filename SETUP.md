# 2027 family trip survey

Live at **https://www.jessepye.com/2027-family-trip/** once GitHub Pages is turned on for this repo
(Settings → Pages → Deploy from a branch → `main`, `/ (root)`). The address comes from the custom domain on your main site.

Answers go to a Google Sheet you own, through a small Google Apps Script web app.
No server, no account with a form service, free.

## Connect it to a Google Sheet (about 3 minutes, one time)

1. Make a new Google Sheet (type `sheets.new` in your browser). Name it something like "2027 family trip survey".
2. In the Sheet: **Extensions → Apps Script**.
3. Delete the starter code, paste in everything from [`apps-script.gs`](apps-script.gs), and click **Save**.
4. Click **Deploy → New deployment**. Click the gear next to "Select type" and pick **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then **Authorize access** and allow it with your Google account
   (Google shows a "hasn't verified this app" warning for your own scripts: **Advanced → Go to … (unsafe)**).
6. Copy the **Web app URL** (it ends in `/exec`).
7. Paste it into [`config.js`](config.js) between the quotes, commit, push.

Until step 7, the page runs in **preview mode**: everything works, nothing is saved.

Each submission becomes one row on a `Responses` tab: name, travel personality, top 3 picks,
every this-or-that, Yes/Maybe/Nah for each place, timing, distance, must-haves and notes.
If someone sends twice, the later row is their latest answers.

## Results page

After someone sends their answers (once at least 3 people have), the last screen shows everyone's picks so far: the family's top
places with Yes/Maybe counts, and each person's travel personality and top 3. It's read from the same
Apps Script, so it works as soon as the Sheet is connected. People only see it after they send, so
their own votes aren't swayed. The "Anything else" notes stay in the Sheet and never show there.

The page is public, so anyone who has the link and finishes the survey could see first names and picks.
Nothing more personal than that is shown.

## Changing questions

Questions, places and photos live in [`data.js`](data.js). New questions show up as new columns automatically.
If you edit `apps-script.gs` later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## Photos

All photos come from Wikimedia Commons under CC BY / CC BY-SA / CC0 / public domain licenses,
credited under each picture and in the "Photo credits" list on the last screen.

They're saved in `photos/` so the page doesn't depend on hotlinking. To add a photo, add it to
`PHOTOS` in `data.js` and to `photos.json`, push to main, and the "Fetch photos" GitHub Action
downloads it into `photos/<key>.jpg`.

## Test it before publishing

The page is plain HTML and JavaScript, so any static file server shows exactly what GitHub Pages will.

```sh
git clone https://github.com/jessepye/2027-family-trip
cd 2027-family-trip
python3 -m http.server 8000
```

Then open http://localhost:8000/ on your computer. To try it on your phone, use your computer's local IP address instead of `localhost` (same Wi-Fi).

Things worth checking:
- Go through it once start to finish on a phone, including Back and "Change my answers".
- Add `#step-30` to the address to jump straight to a screen (30 is the top-3 ranking, 35 is the result).
- Once the Sheet is set up, paste the `/exec` URL into `config.js` locally and submit a test answer. A row should appear in the Sheet within a few seconds. Delete the test row before you send the link out.
- Answers in progress are kept in the browser. To start over, clear site data or use a private window.
