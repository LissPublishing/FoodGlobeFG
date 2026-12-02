# FoodGlobe

Static website export of the published FoodGlobe Site, version 15. Includes the Christmas collection, FoodScore, profiles, recipe photos and credits, comments, likes, and replies. The site needs no build step.

## Upload to GitHub Pages

1. Extract FoodGlobe.zip. Open the extracted folder and locate index.html.
2. In your GitHub repository, open **Code → Add file → Upload files**. Drag in the contents of the extracted folder, including the assets and downloads folders, with their folder structure intact. Commit to main. Include the .nojekyll file if your upload interface shows it.
3. Confirm index.html and assets/ appear directly at the top level of your repository.
4. In **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then click **Save**.
5. When GitHub Pages shows the published URL, open it and test **Themed → Christmas Food** and a recipe. If you see a 404, check the Pages deployment in **Actions** and confirm your branch, folder, and index.html placement.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Upload to another static host

Upload the extracted contents to your host's public directory. If the host asks for a publish directory, select the folder containing index.html. If it asks for a build command, leave that field blank. Keep the original filenames, capitalization, and folder structure.

## Preview on your computer

With Python 3 installed, open a terminal in the extracted folder and run `py -m http.server 8000` on Windows or `python3 -m http.server 8000` on macOS or Linux. Then open http://localhost:8000 in your browser. Using a local HTTP server lets the restaurant city index load correctly.

## What to know after moving the site

- FoodGlobe stores your personal activity, including favourites, cookbooks, ratings, comments, likes, and FoodScore activity, in your browser. A new website address starts with fresh browser data. Sample profiles and comments are included in the site files.
- Restaurant discovery requires an internet connection and depends on an external OpenStreetMap data service. Recipe content and photos are included.
- Recipe photo credits and license links appear in recipe details. The photo metadata is in recipe-photos.js.
- The older ZIP inside downloads/ is a legacy site asset. Use the index.html and folders from this outer export when uploading.
