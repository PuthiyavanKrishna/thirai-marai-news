# Thirai Marai News — GitHub Pages website

Responsive Tamil news channel website starter for `PuthiyavanKrishna/thirai-marai-news`.

## Publish with GitHub Pages
1. Download and extract this ZIP.
2. Open your repository: https://github.com/PuthiyavanKrishna/thirai-marai-news
3. Choose **Add file → Upload files**.
4. Upload `index.html`, `README.md`, and the `assets` folder contents while keeping the folder structure.
5. Commit the files to the `main` branch.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
8. Wait for the Pages deployment. Expected address: https://puthiyavankrishna.github.io/thirai-marai-news/

## Configure YouTube
Edit `assets/config.js`:
- `youtubeChannelUrl`: your official channel URL.
- `youtubeLiveEmbedUrl`: when you have a live video ID, set it to `https://www.youtube.com/embed/VIDEO_ID`.

The current page is a static front-end. It does not itself create or broadcast a live stream.

## Update news
Edit `assets/news.js`. Replace the sample/demo cards with verified news. Keep the same object structure:
`{category:"தென்காசி",title:"செய்தி தலைப்பு",summary:"சுருக்கம்"}`

## Important security and hosting notes
- GitHub Pages is static hosting. It cannot run a Python/PHP server, store private credentials, or provide secure server-side admin login.
- Do not put passwords, API keys, YouTube stream keys, or private reporter data in this repository.
- A real secure admin/news-management system needs a separate backend/API with authentication, authorization, HTTPS, input validation, backups and audit logs. That backend must be hosted separately; GitHub Pages can remain the public website.
- Do not use this starter's demo content as actual news.
