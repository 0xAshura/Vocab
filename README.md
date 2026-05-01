# WordSpring Daily

WordSpring Daily is a static vocabulary web app that can be hosted directly on GitHub Pages.

It gives a new 5-word lesson each day:

- 1 word from `A1`
- 1 word from `A2`
- 1 word from `B1`
- 1 word from `B2`
- 1 word from `C1`

The starter deck includes `75` curated words in total. After all of them have been introduced, the app automatically switches to review sessions based on your saved progress.

Each word includes:

- a meaning
- an example sentence
- a short memory tip

After studying the cards, the learner takes a 5-question multiple-choice quiz. The app then tracks:

- daily sessions
- unlocked words
- practiced words
- mastered words
- quiz streak

## How progress works

The app saves progress in `localStorage`, so it works without any backend.

Important note:

- Progress is saved per browser and per device.
- If you switch browsers or clear browser storage, your saved progress will be lost.

## Files

- `index.html` - app structure
- `styles.css` - layout and design
- `words.js` - built-in vocabulary bank
- `app.js` - lesson logic, quiz logic, and tracking

## Run locally

You can open `index.html` directly in your browser.

If you want to use a local web server instead, you can also run one with any static server tool.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload these files to the root of the repository.
3. Push the repository to GitHub.
4. Open the repository on GitHub.
5. Go to `Settings` -> `Pages`.
6. Under `Build and deployment`, choose `Deploy from a branch`.
7. Select your main branch and the `/root` folder.
8. Save the settings.
9. GitHub will publish the app and give you a public URL.

## Customizing the word list

To add more words, edit `words.js` and follow the same object structure used in the existing entries.
