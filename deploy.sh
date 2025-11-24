
#!/bin/zsh
# Automated deployment script for my-portfolio

# Exit on error
set -e

echo "1. Building Project..."
npm run build

echo "2. Adding .nojekyll..."
touch out/.nojekyll

echo "3. Committing and pushing source changes to my-portfolio..."
git add .
git commit -m "Update portfolio and deploy"
git push

echo "4. Copying files to ../ta1cy.github.io..."
# MAKE SURE THIS PATH IS CORRECT FOR YOUR COMPUTER
rm -rf ../ta1cy.github.io/*
cp -R out/* ../ta1cy.github.io/

echo "5. Deploying to ta1cy.github.io..."
cd ../ta1cy.github.io
git add .
git commit -m "Deploy updated portfolio"
git push origin main

echo "Done! Site is live."
