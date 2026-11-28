# Jermain Okila | Portfolio

A dark, minimal full-stack developer portfolio built with plain HTML, CSS and JavaScript (no build step).

## Edit your details

Open `assets/js/main.js`. Everything personal is at the top:

- `PROFILE`: your email, LinkedIn URL, resume path and (optional) contact form endpoint
- `SKILLS`: skills grouped by layer (Frontend, Backend, Mobile, Databases, APIs, Tools). Empty groups are hidden automatically.
- `PROJECTS`: one block per project (title, description, stack, repo link, optional screenshot and live link)

Text in the hero and About section is in `index.html`. Edit it so it sounds like you.

## Add your resume

1. Put your PDF in `assets/resume/`.
2. Set `resume: "assets/resume/YourFile.pdf"` in `PROFILE`. The "Download resume" button appears automatically.

## Add project screenshots

Save images in `assets/img/projects/` and set `image: "assets/img/projects/name.png"` on the project.

## Make the contact form work

Without a form endpoint, the form opens the visitor's email app. For real submissions, create a free form at formspree.io and paste its URL into `formEndpoint`.

## Publish on GitHub Pages

1. Replace the files in your repo with these and commit.
2. On GitHub: Settings, then Pages, then deploy from the `master` branch (root folder).
3. Your site will be at `https://JermainOkila.github.io/<repo-name>/`. Naming the repo `JermainOkila.github.io` gives you the shorter `https://JermainOkila.github.io/`.

You can delete the old files: `assets/css/style*.css`, `assets/js/script.js` and the unused images.
