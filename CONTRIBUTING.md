# Contributing

Issues and pull requests are welcome, whether it is a bug, a better explanation or a third game.

## Getting started

There is nothing to install and nothing to build. Serve the folder and open http://localhost:4173:

```sh
python3 -m http.server 4173
```

Add `#debug` to the address and the console has `window.nand`: the camera, the simulator, the chip's layout and the clock.

## Before you open a pull request

Run the checks. You only need Node, no packages:

```sh
node test/all.js
```

If you changed something you can see, look at it on a wide window and on a phone-sized one, and put a picture in the pull request.

## Two rules

1. **Everything inside the chip is a NAND gate.** No shortcuts in the simulator: no memory that is really an array, no adder that is really a `+`. If the chip needs something new, wire it up in `js/chip.js`.
2. **No dependencies and no build step.** Plain JavaScript that runs as it is.

## Adding a game

A game is a program of at most 256 instructions. [docs/isa.md](docs/isa.md) has the instruction set. `js/snake.js` is a good example to start from, and its entry in `NN.games` in `js/words.js` tells the page what to call it, what colors the screen has and which gates are fun to break. The page only switches between two games for now, so a third one also needs a way to be chosen: look for `NN.choose` and `NN.swap` in `js/app.js`. `test/snake.js` shows how to play a game thousands of times without a screen.
