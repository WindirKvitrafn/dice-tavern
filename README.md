# Dice Tavern · Terningkroen

Bring the tavern dice game from *Kingdom Come: Deliverance II* to your kitchen table. Gather two to six players, six real dice and one phone. You roll the dice and decide what to keep. Dice Tavern adds up the points, tracks whose turn it is and shows how many dice you can roll next.

The app opens in Norwegian. Tap **EN** in the top right for English. You can switch languages at any point without losing your turn.

## Try a turn

Say you roll **4, 4, 4, 5, 2, 3**. Tap the three fours and the five. The fours score 400 and the five adds 50. Now you have a choice.

- **Bank points** to add 450 to your score and pass the phone.
- **Roll again** to try your luck with the two remaining dice. If you roll a 2 and a 3, tap **Bust**. You lose the 450 points from this turn. Anything you banked earlier is safe.

If you score with all six dice, you can pick them all up and keep going. Open **Rules** for the scoring table, or **History** to settle a dispute over the last roll. Use **Undo** if someone tapped too soon.

## Choose your dice

Open **Setup** to enter player names, change the default target of 4,000 points and pick a dice set.

| Mode | What to do |
| --- | --- |
| Standard dice | Use six ordinary six-sided dice. Tap only the faces you keep from each roll. |
| KCD2 dice | Use **Add joker** for the Devil’s Head symbol. Two sixes and a joker score 600. A lone joker scores nothing. Read weighted dice by the face they land on. |

Both modes use the same base scoring rules. Badge effects are outside the scope of this scorekeeper.

## Run it locally

Download the ZIP from **Code → Download ZIP**, extract it and open `index.html` in a browser. For consistent browser storage, you can also serve the folder locally with Python 3.

```sh
git clone https://github.com/WindirKvitrafn/dice-tavern.git
cd dice-tavern
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). To use it on a phone, serve the same files on a static web host and open the site in your mobile browser. The HTML, CSS, JavaScript, artwork and font are ready to use without a build step.

The current game, player names, roll history and language preference stay in the browser’s local storage when available. They do not sync between devices. Clearing site data removes the saved game.

## Credits

Dice Tavern is an unofficial fan project, independent of Warhorse Studios and Deep Silver. See the [GamesRadar+ scoring guide](https://www.gamesradar.com/games/action-rpg/kingdom-come-deliverance-2-dice-how-to-play/) for a reference on the in-game rules.

The bundled typeface is Cormorant Garamond Bold by the Cormorant Project Authors, distributed under the [SIL Open Font License 1.1](FONT-LICENSE.txt).
