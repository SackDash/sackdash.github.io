# Foothills Arcade

[Choose a game](https://foothillsarcade.github.io/) · [Sack Dash](https://foothillsarcade.github.io/sack-dash/) · [Sleigh Rush](https://foothillsarcade.github.io/sleigh-rush/)

GitHub Pages publishes this site from the root of the main branch. The games and launcher run directly in the browser. [The original arcade](https://sackdash.github.io/) also serves the shared scripts and styles used by the [Foothills Arcade pages](https://github.com/FoothillsArcade/foothillsarcade.github.io). Keep that site online. Browser saves are separate for each address.

## Adding a game

1. Put the new game in its own folder, for example `snow-rally/`. Its start page should be `index.html`. Use relative paths for its assets.
2. Add a cover image with the title on it, for example `snow-rally/cover.png`. A 400 × 228 pixel image fits the cover exactly. You can skip the cover and use the automatic title card.
3. Add the same game page in the Foothills Arcade repository, linking its assets here, or use the full game URL in the catalogue.
4. Add one entry between the brackets in [games.js](games.js) and commit the changes to main. An example entry is shown below.

```js
{ name: 'Snow Rally', url: 'snow-rally/', players: '1 PLAYER', cover: 'snow-rally/cover.png' },
```

The homepage adds page controls once there are more than two games. For consistent navigation, link back to `../` from the new game's main menu. Keep private keys, passwords and unpublished material out of this public repository.

## Playing Sleigh Rush

Fly with the arrow keys or WASD, or drag on a touchscreen. Follow the gold marker to the next chimney. Press Space or tap the gift when the beacon turns green. Flying low over the chimney also delivers the present. Dodge planes, satellites, hot-air balloons and birds.

In Solo Flight, you have 90 seconds. Every five deliveries restores one missing heart. Press P or Escape to pause.

For a private match, choose Multiplayer and Create Room. Send your friend the invitation link or six-character code. Once they join, select Start Round. Both players fly in separate skies for 45 seconds. Your third hit locks your total, and the other player can keep delivering. There are no extra hearts or pauses. The highest total wins, even if that player ran out of lives first. Equal scores are a draw. Choose Rematch on both screens to fly again.

## Local preview

Run `python3 -m http.server 8000` from this folder and open [the preview](http://localhost:8000/). The arcade and Sleigh Rush share the drawing code in `pixel.js` and `winter.js`. Sack Dash retains its own game code, progress keys and existing online service.
