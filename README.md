CI/CD Demo by Adnan

An animated one-page website that explains CI/CD, released to GitHub Pages by a GitHub Actions pipeline. Bad code is stopped before it reaches the site, and the bad commit is reverted automatically.

Live site: https://adnan6727.github.io/web-cicd/

Project structure
web-cicd/
├── .github/workflows/deploy.yml   # the pipeline
├── site/
│   ├── index.html                 # the web page
│   └── updates.js                 # the list of updates
├── test.js                        # checks the files
├── check.js                       # checks the page in a real browser
└── README.md
How the pipeline works

Every push to main:

Installs a test browser.
Runs test.js to check the update entries and files.
Runs check.js to open the page and confirm the heading, pipeline, button and updates are visible with no script errors.
Deploys the site folder if both checks pass.
If either check fails, skips the deploy and reverts the latest commit.
push -> test -> pass -> deploy
             -> fail -> revert commit (live site unchanged)
Setup
Go to Settings > Pages and set Source to GitHub Actions.
Commit to main.
Watch the run in the Actions tab.
Make a change
Design or layout: edit site/index.html.
New update: add an entry at the top of the list in site/updates.js:
js
{ date: "2026-12-31", title: "My update", text: "What changed." },

The date must be in YYYY-MM-DD format.

Demo: bad code gets pushed
Show the working website.
Delete the </style> line in site/index.html and commit.
Open Actions. The browser check fails and Roll back the bad commit runs.
Refresh the website. It still works.
Open the commit history to see the new Revert commit.
Limits
Only the latest commit is reverted. If you push several commits together, check the earlier ones yourself.
The checks only catch what they test for. A change that looks wrong but passes will go live.
Changes to the pipeline file itself cannot be auto-reverted.
Run the checks locally
bash
node test.js
npm install playwright@1
npx playwright install chromium
node check.js "file://$PWD/site/
