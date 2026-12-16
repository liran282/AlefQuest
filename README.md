# AlefQuest
A Hebrew learning site for English speakers. Open the two games under Play, explore the alphabet and vowels under Learn, or try tracing and flashcards under Practice.

## Classroom use

Pick an explorer before playing. Each browser stores six independent sets of progress and avatar choices in local storage. These slots are shared by anyone using that browser. Clearing site data removes them. Game nicknames and drawings are not saved. Solo words count solved prompts including retries. Cards and tracing are self-assessed. Two-player results appear only in the round summary.

## Development

Serve the repository root with `python3 -m http.server 8000`. No build is needed to play. For GitHub Pages, publish the root of main. All links are relative.

The home page and Hebglish share the same 3D scene. To rebuild after editing src/scene.js, install three@0.187.0 and esbuild@0.28.2 locally, then run `npx esbuild src/scene.js --bundle --minify --outfile=games/hebglish/scene.js`. Three.js license terms are in assets/three-LICENSE.txt.
