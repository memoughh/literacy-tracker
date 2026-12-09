# Everyday Skills — Adult Functional Literacy Trainer

A small, editable website made with plain HTML, CSS, and JavaScript.

## Run it
1. Keep `index.html`, `styles.css`, and `script.js` in the same folder.
2. Open `index.html` in a modern web browser.
3. No installation, server, or internet connection is required.

## Edit the content
Open `script.js` in a text editor. Near the top, find the `LESSONS` array.
Each lesson includes:
- `id`: unique short identifier
- `title`, `category`, `icon`, `description`
- `document`: HTML shown to the learner
- `reminder`: note shown below the document
- `questions`: exactly three multiple-choice questions

For each question, `answer` is the correct option's position, starting at 0.
For example, `answer: 0` means the first option is correct.

Edit the appearance in `styles.css`. Edit page structure and headings in `index.html`.

## Progress and privacy
Lesson completion, attempts, and best score are stored in the browser's localStorage on the current device. There is no account, server, or data upload. Clearing browser data may remove progress.

## Important content note
The medicine label is fictional and for reading practice only. It must not be used to make real medication decisions. The transport schedules and other sample documents are fictional too.
