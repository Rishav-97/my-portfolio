# Rishav Kumar’s analytics portfolio

Open `index.html` to preview the site. The site uses static HTML, CSS, and JavaScript and works at either a GitHub Pages account URL or a repository URL.

## Publish with GitHub Pages

1. For `https://USERNAME.github.io/`, name the repository `USERNAME.github.io`. An existing repository with another name will publish at `https://USERNAME.github.io/REPOSITORY/`.
2. Unzip the source and put its contents at the **top level** of the repository. Include the `.nojekyll` file if you are uploading via Git. If your upload skipped it, create an empty file with that name in the repository.
3. Commit to `main`. In **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**. Save.
4. When the deployment completes, open **Settings → Pages → Visit site**.

[GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## Publish a project or case study

You can do this in GitHub’s web editor. Upload files using **Add file → Upload files** while inside the repository’s `files/` folder. Next, open `portfolio-content.js` and click the pencil icon. Paste an entry between the brackets of `projects: []` or `caseStudies: []`. Keep the comma after each entry when you add more.

```js
{
  title: "Your published title",
  summary: "One or two sentences on the problem and what you did.",
  writeup: \`
Problem
What question were you trying to answer?

Approach
What data and methods did you use?

Findings
What did you learn? Include limitations where relevant.
  \`,
  links: [
    { label: "Open report", url: "files/my-report.pdf" },
    { label: "Download data", url: "files/my-data.csv" },
  ],
},
```

You can remove the `writeup` field for a file-only entry, use `links: []` for a text-only entry, or replace a file path with a full published dashboard or GitHub URL. PDFs, images, spreadsheets, notebooks, and other uploaded files can be linked. Some formats open in the browser and some download. Use the actual filename and matching capitalization. Write-ups are shown as plain text. Escape any literal backtick or dollar-brace sequence when pasting inside a JavaScript template literal.

Commit your changes. Pages will redeploy automatically. Edit `about.html` for bio, work history, or education changes. The hero is an illustrative image of agriculture technology.
