# wilsut.github.io

Personal portfolio of William Sutanto, live at **https://wilsut.github.io/**.

A single static page: plain HTML, CSS and a little vanilla JavaScript. No frameworks, no build step. GitHub Pages serves the files as they are.

## Structure

```
index.html      All content: intro, about, experience, projects, skills, education
css/style.css   Styles. Colors and fonts are set as variables at the top (light + dark theme)
js/main.js      Theme toggle, current-section highlight in the nav, footer year
img/            avatar.jpg (cropped portrait shown on the page), profile.jpg (link-preview image)
favicon.svg     Browser tab icon
```

## Editing

- **Content:** edit `index.html`. Each job, project or degree is one `<li class="entry">` block; highlights are the `<li>` items in its `entry__points` list, and a project's tech is its `tags` list. Copy a block to add another.
- **Skills:** each skill is an `<li>` inside the matching group in the Skills section.
- **Colors:** change the `--accent` (and other) variables at the top of `css/style.css`. The dark theme has its own copy just below.
- **Photo:** replace `img/avatar.jpg` with a square image (at least 176×176 px).

## Preview locally

Any static file server works, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Push to `master`. GitHub Pages publishes the site automatically.
