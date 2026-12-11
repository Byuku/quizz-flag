# Quizz Flag

A mini quiz to learn country flags.

Claude built this project. I supervised the work.

<img width="491" height="603" alt="Capture d’écran 2026-12-09 à 14 15 44" src="https://github.com/user-attachments/assets/62ef3f71-dbc6-4be3-8ef5-ca9e56ee0fcc" />

## How the game works

The game shows a flag. The flag comes from the `countriesnow.space` API.

The API returns a list of countries. Each country has a name and a flag image. Example of a response for one country:

```json
{"name":"France","flag":"https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg","iso2":"FR","iso3":"FRA"}
```

The `name` field of the shown country is the correct answer.

The game then picks 3 other countries at random. These 3 countries are the wrong answers. The game shows 4 buttons in total: the correct answer and the 3 wrong ones. The button order is random.

The player clicks a button.

- If the answer is correct, the button turns green.
- If the answer is wrong, the clicked button turns red. The button with the correct answer turns green.

The player then clicks "Next" to go to the next flag.

## Project files

| File | Role |
|---|---|
| `index.html` | Page structure |
| `style.css` | Page style |
| `script.js` | Game logic |

## Run the game

Open the `index.html` file in a browser.

## Data source

API used: `https://countriesnow.space/api/v0.1/countries/flag/images`
