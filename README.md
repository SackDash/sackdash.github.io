# Foothills Arcade

[Choose a game](https://sackdash.github.io/) · [Sack Dash](https://sackdash.github.io/sack-dash/) · [Sleigh Rush](https://sackdash.github.io/sleigh-rush/)

GitHub Pages publishes this site from the root of the main branch. The games and launcher run directly in the browser.

## Adding a game

1. Put the new game in its own folder, for example `snow-rally/`. Its start page should be `index.html`. Use relative paths for its assets.
2. Add a cover image with the title on it, for example `snow-rally/cover.png`. A 400 × 228 pixel image fits the cover exactly. You can skip the cover and use the automatic title card.
3. Add one entry between the brackets in [games.js](games.js) and commit the changes to main. An example entry is shown below.

```js
{ name: 'Snow Rally', url: 'snow-rally/', players: '1 PLAYER', cover: 'snow-rally/cover.png' },
```

The homepage adds page controls once there are more than two games. For consistent navigation, link back to `../` from the new game's main menu. Keep private keys, passwords and unpublished material out of this public repository.

## Playing Sleigh Rush

Fly with the arrow keys or WASD, or drag on a touchscreen. Follow the gold marker to the next chimney. Press Space or tap the gift when the beacon turns green. Flying low over the chimney also delivers the present. Dodge planes, satellites, hot-air balloons and birds. Each five deliveries restores a missing heart. Press P or Escape to pause.

## Local preview

Run `python3 -m http.server 8000` from this folder and open [the preview](http://localhost:8000/). The arcade and Sleigh Rush share the drawing code in `pixel.js` and `winter.js`. Sack Dash retains its own game code, progress keys and existing online service.
