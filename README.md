# yfyangseu.github.io

Personal website, built with Jekyll and served by GitHub Pages.

## Where to edit

| What | File |
|---|---|
| Name, sidebar links, site description | `_config.yml` |
| Intro paragraph | `index.html` (the `#about` section) |
| Education | `_data/education.yml` |
| Experience | `_data/experience.yml` |
| Publications | `_data/publications.yml` (newest first; the field guide is at the top of the file) |
| Service and awards | `_data/service.yml` |
| Styles | `assets/css/main.css` |
| PDFs and logos | `files/` |

## Preview locally

Requires Ruby 3.x (the macOS system Ruby is too old), e.g. `brew install ruby`.

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
