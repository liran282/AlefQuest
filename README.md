# AlefQuest
A Hebrew learning site for English speakers. Open the two games under Play, explore the alphabet and vowels under Learn, or try tracing and flashcards under Practice.

## Classroom use

Pick an explorer before playing. Each browser stores six independent sets of progress and avatar choices in local storage. These slots are shared by anyone using that browser. Clearing site data removes them. Game nicknames and drawings are not saved. Solo words count solved prompts including retries. Cards and tracing are self-assessed. Two-player results appear only in the round summary.

## Development

Serve the repository root with `python3 -m http.server 8000`. No build is needed to play. For GitHub Pages, publish the root of main. All links are relative.

The home page and Hebglish share the same 3D scene. To rebuild after editing src/scene.js, install three@0.187.0 and esbuild@0.28.2 locally, then run `npx esbuild src/scene.js --bundle --minify --outfile=games/hebglish/scene.js`. Three.js license terms are in assets/three-LICENSE.txt.

## Arcade and galaxy

Visit games/arcade/ through the game links. Vowel Lab, Build a Word, Memory Match, Read Aloud, Asteroid Defense and Grand Prix use the shared card and sound data. Read Aloud requests microphone permission only on Record, releases the microphone after five seconds or on Stop, and uses temporary browser audio for self-comparison. No speech service or recording upload is used.

Each solo success earns one star and 5 or 10 XP. The first five daily challenges add five bonus stars. Levels advance every 50 XP. Unlocks on the map are shortcuts to activities that are always available on the home page. Missed prompts receive more weight on future draws, and selected games vary the number of choices. Recording self-checks are self-reported. Resetting a profile also resets its purchases and badges.

The shared Three.js bundle includes src/map.js. The site uses local calendar dates for daily missions and browser storage for progress. Keep shared devices on one active profile at a time.
