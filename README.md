# Portfolio site

Plain HTML, CSS and JavaScript with no build step.

## Project layout

| Path       | What it holds                                                                                   |
| ---------- | ----------------------------------------------------------------------------------------------- |
| content.js | All the site's text: name, projects, resume, headings, form messages and form key               |
| index.html | Page structure                                                                                  |
| css/       | One stylesheet for the basics, then one per sheet. peel.css is shared by projects and fun facts |
| js/        | One script per feature. dom.js holds shared helpers and main.js starts everything               |
| images/    | Icons and pictures                                                                              |
| demo/      | The Price Tracker demo, a separate page with its own style, data and script                     |

To change wording, edit content.js only. To change how something looks or behaves, edit its file in css/ or js/.

Scripts are loaded in order by index.html and share one `App` object, so the site also works when opened straight from disk.

## Code style

Settings are in .editorconfig and .prettierrc. To format everything: `npx prettier@3 --write .`

## Edit your content

1. Open your repo on github.com, click content.js, then the pencil icon.
2. Change the text between the quote marks. Keep commas and brackets.
3. Click "Commit changes". Cloudflare Pages / Netlify / Vercel redeploys in about a minute.

To add a project, copy one project block (from `{` to `},`) in content.js and paste it below the last one.
To use a screenshot, upload it to the images folder and set `image: "images/yourfile.png"`.

## Set up the Request resume form

1. Go to https://web3forms.com, enter your email, and copy the access key.
2. Paste it into `formKey` in content.js.
3. Redeploy. Submissions arrive in your inbox with the visitor's name, email, and company.
   The visitor's email address is not verified, so check it before replying.

## Preview on your computer

Double-click index.html. (The form only sends from the live site.)

## Deploy

Push these files to a GitHub repo. In Cloudflare Pages, Netlify, or Vercel, import the repo with no build command and the root folder as the output directory.
