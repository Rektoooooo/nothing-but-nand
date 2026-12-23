// Runs every check, as many at once as the computer has cores. Prints what failed, and why.
const { spawn } = require("child_process"), { join } = require("path"), { cpus } = require("os");
const runs = ["twin.js bricks 14", "twin.js snake 14", "snake.js 300000 auto", "snake.js 200000 mixed", "snake.js 500000 mash", "soak.js 500000 mash", "lockstep.js 20 400", "ref-emulator.test.js", "same-chip.js",
  "game-on-chip.js 5000 bricks", "game-on-chip.js 5000 snake", "layout.js bricks", "layout.js snake", "ride.js bricks", "ride.js snake"];
let next = 0, failed = 0;
const one = () => new Promise((done) => {
  if (next >= runs.length) return done();
  const name = runs[next++], [file, ...args] = name.split(" "), t = performance.now(), p = spawn(process.execPath, [join(__dirname, file), ...args]); let out = "";
  p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
  p.on("close", (code) => { console.log(`${code === 0 ? "ok  " : "FAIL"} ${name} (${((performance.now() - t) / 1000).toFixed(1)} s)`); if (code !== 0) { failed++; console.log(out); } done(one()); });
});
Promise.all(Array.from({ length: cpus().length }, one)).then(() => { console.log(failed ? `${failed} of ${runs.length} failed` : `All ${runs.length} passed`); process.exit(failed ? 1 : 0); });
