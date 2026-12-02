# WOCCOM website

Website of the Workshop and Conference on Computational Mathematics and Modelling (WOCCOM),
organised by the Computational Fluid Dynamics and Numerical Methods Research Group.

Plain HTML, CSS and one small script. There is no build step: edit a file, commit, and GitHub Pages publishes it.

## Publishing

Replace the contents of the `woccom.github.io` repository with the contents of this folder
(delete the old files first so nothing from the previous site is left behind), then commit and push.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | WOCCOM 2027: speakers, key dates, programme, abstracts, registration, venue, committees, contact, sponsors |
| `archive.html` | Past editions: book of abstracts and materials for each year |
| `about.html` | The research group and its members |
| `404.html` | Shown when someone follows an old link |
| `css/style.css` | All styling. Colours are set once at the top, under "Tokens" |
| `js/site.js` | Mobile menu, photo placeholders, "Read full abstract" button |

The header and footer are repeated in each page. If you change a menu item, change it in all four HTML files.

## What still needs your details

Everything that is a placeholder is marked on the page with a yellow "To be confirmed" note,
and in the HTML with a comment that starts `PLACEHOLDER`. Search the files for `PLACEHOLDER`,
`tbc` and `is-pending` to find them all.

`index.html`

- [ ] Edition number in the hero ("the 19th annual meeting"): 2026 was the 18th, so 2027 is taken to be the 19th
- [ ] Topics and theme for 2027 (About section)
- [ ] Speaker photos, talk titles and abstracts (five photos missing; Prof Motsa's is carried over from the old site)
- [ ] Programme: the three-day outline is a typical shape, not the agreed programme
- [ ] Abstract guidelines (talk length, prizes) and the submission form link; the template is in `documents/2027/`
- [ ] Registration: who counts as "student" and "staff", banking details, registration form link
- [ ] Venue: check the street address and travel notes, add a photo, add accommodation rates and booking details
- [ ] Organising committee (currently the 2026 list) and scientific committee
- [ ] Sponsors: the two logos are carried over from the old site; confirm them for 2027 and add the others
- [ ] Social media logos: save the official LinkedIn, TikTok and X logo files in `images/social/` (see below)

`archive.html`

- [ ] Documents for the years between 2009 and 2025

`about.html`

- [ ] Details of seminars, retreats and projects, if you want them listed

## Common edits

### Add a speaker's photo

Save the portrait (taller than wide, about 800 × 1000 px, JPEG) in `images/speakers/` under the
file name the page already expects. The photo then appears by itself; no HTML change is needed.

| Speaker | File name |
| --- | --- |
| Prof David Mason | `images/speakers/david-mason.jpg` |
| Prof Sandile Motsa | `images/speakers/sandile-motsa.jpg` (already there) |
| Prof Mapundi Banda | `images/speakers/mapundi-banda.jpg` |
| Prof Sibusiso Moyo | `images/speakers/sibusiso-moyo.jpg` |
| Prof Jitesh Gajjar | `images/speakers/jitesh-gajjar.jpg` |
| Prof Sachin Shaw | `images/speakers/sachin-shaw.jpg` |

The venue photo works the same way: save a landscape photo as `images/venue.jpg`.

### Add a talk title and abstract

In `index.html`, find the speaker and change

```html
<p class="talk-title is-pending">Title to be announced</p>
<div class="abstract is-pending">
  <p>The abstract for this lecture will appear here.</p>
</div>
```

to

```html
<p class="talk-title">The title of the lecture</p>
<div class="abstract">
  <p>First paragraph of the abstract.</p>
  <p>Second paragraph, if there is one.</p>
</div>
```

Remove `is-pending` in both places. Long abstracts are shortened on the page with a "Read full abstract" button.

### Open registration or abstract submission

Find the dashed button, for example

```html
<span class="btn btn-pending">Registration opens on 15 January 2027</span>
```

and replace it with a link to the form:

```html
<a class="btn btn-primary" href="https://forms.gle/your-form">Register for WOCCOM 2027</a>
```

### Change a key date

Each date in the Key dates section of `index.html` is one `<li>`. Things that happen on the same day share it:

```html
<li>
  <time datetime="2027-04-30">30 April 2027</time>
  <span class="what">Early-bird registration closes</span>
  <span class="what">Abstract submission deadline</span>
</li>
```

Change the visible date and the `datetime` value together. The same dates also appear in the fee table,
on the two "opens on" buttons and in the "How to submit" steps, so search `index.html` for the old date.
If you add or remove a whole date, change the number of columns in `css/style.css` (search for "One column per date").

### Change the fees

The fees are a small table in the Registration section of `index.html` (`<table class="fee-table">`).
Edit the amounts in the `<td>` cells.

### Replace the abstract template

Overwrite `documents/2027/WOCCOM2027_Abstract_Template.tex` with the new file, keeping the same name.

### Social media links and logos

The LinkedIn, TikTok and X links are in the Contact section of `index.html` and `about.html`, and in the footer of every page.
They work as text links. To show each platform's logo beside its link, save the official logo file in `images/social/` as
`linkedin.svg`, `tiktok.svg` and `x.svg` (`.png` also works). The logos then appear by themselves, with no HTML change.

### Add a sponsor

Save the logo in `images/sponsors/` (white or transparent background works best) and add a line to the list at the end of `index.html`:

```html
<li><img src="images/sponsors/name.png" alt="Full name of the sponsor"></li>
```

Delete a `<li class="slot-empty">` line for each logo you add.

### Add a past edition

Put the files in `documents/<year>/`, then in `archive.html` copy the `<article class="edition">` block for 2026 and edit it. Each document is one `<li>` in the list.

### Remove a "To be confirmed" note

Delete the `<span class="tbc">...</span>` next to the heading once the content is final.

## Credits

Typefaces: STIX Two Text and IBM Plex Sans, both under the SIL Open Font License, served from `fonts/`.
The picture at the top of the home page is computed, not drawn: streamlines of ideal flow past a cylinder, ψ = U(r − a²/r) sin θ, at equal steps of ψ.
