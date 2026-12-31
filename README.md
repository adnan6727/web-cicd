# Adnan's CI/CD demo

## Publish it (once)
1. Create a new repository on GitHub.
2. In this folder:
   git init -b main
   git add .
   git commit -m "First version"
   git remote add origin https://github.com/adnan6727/YOUR-REPO.git
   git push -u origin main
3. On GitHub: Settings > Pages > Source > GitHub Actions.
4. Actions tab > CI/CD > Run workflow (the first run may fail if step 3 was not done yet).

## Add an update
Edit site/updates.js, add an entry at the top, then:
   git commit -am "Add update"
   git push
The pipeline tests and deploys it automatically.
