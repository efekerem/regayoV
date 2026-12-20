# regayoV

A browser-based keyboard instrument inspired by the [Voyager Golden Record](https://en.wikipedia.org/wiki/Voyager_Golden_Record) and Emir Minas.

![Voyager Golden Record cover, photographed by NASA/JPL](https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg/500px-The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg)

Logo image: [Voyager Golden Record cover, NASA/JPL](https://commons.wikimedia.org/wiki/File:The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg), public domain.

## Fork and modify, run on GitHub Pages or locally

The instrument is built with static HTML, CSS, and JavaScript, and it can be hosted on GitHub Pages. Just fork the whole repository, deploy Pages from the settings, add or change tunings as you wish (see below).

You can also serve this folder over HTTP (for example, with `npx serve .`) and open the local address. The browser's audio engine starts after the first note is played. An internet connection is needed to load [Tone.js](https://github.com/Tonejs/Tone.js/) and Open Sans.

### Add a tuning

When you host this instrument locally, or fork it on your own GitHub Pages, you can create new Tunings.

Add a `.txt` file to `Tunings/` with a `Key` and `Frequency` header and one row for each of the 36 instrument keys. Use `Tunings/EmptyTemplate.txt` as a starting point. Frequencies are in hertz; use `0` for a silent key.

On GitHub Pages, the tuning menu discovers `.txt` files from the repository's `Tunings/` folder when the page loads. For local development or other hosts, add the new filename to `Tunings/index.json` as well. Choose **Edit** to adjust frequencies in the browser, then **Save** to download the current tuning as `NewTuning.txt`.

## Controls

- Choose a tuning from the menu (`PianoC4` is chosen by default).
- Press the matching keys on your keyboard or click a key with your mouse.
- Enable **Edit** to change frequencies without playing notes.
- Enable **Sustain** to let released notes fade out over three seconds.
- Use the switch in the top-right corner to change themes.

## Limitations

This instrument uses [Tone.js](https://github.com/Tonejs/Tone.js/) web audio framework and cannot produce sounds over 20.000 Hz. Therefore you cannot enter a value over "20000" for any key. If you prepare a tuning with a key over "20000" value, that tuning will give an error to load and will not produce any sounds.

## Random references

- [Tone.js](https://github.com/Tonejs/Tone.js/)
- https://pianointune.blogspot.com/2010/08/musical-note-frequencies.html
- https://en.wikipedia.org/wiki/List_of_integer_sequences

## Notes on Tunings

-   1regayoV: Voyager 1 spacecraft's journey within the solar system, each keyboard spans from Earth Launch (September 1977 at	1.008 AU is 1 (keyboard "Z") --> 20.00 Hz) to Heliopause Crossing—the plasma boundary where the solar wind ends and interstellar space begins (Aug 2012 (Heliopause) 121.600 AU is 36 (key "0") --> 20,000.00 Hz).
-   2regayoV: Voyager 2 spacecraft's journey within the solar system, each keyboard spans from Earth Launch (August 1977 at	1.012 AU is 1 (keyboard "Z") --> 20.00 Hz) to Heliopause Crossing—the plasma boundary where the solar wind ends and interstellar space begins (November 2018 (Heliopause) 119.000 AU is 36 (key "0") --> 20,000.00 Hz).
-   EmptyTemplate: As is.
-   Fibonacci: https://oeis.org/A000045
-   HighlyTotient: https://oeis.org/A097942
-   JordanPolya: https://oeis.org/A001013
-   LazyCaterer: https://oeis.org/A000124
-   Oblong: https://oeis.org/A002378
-   Pentagonal: https://oeis.org/A001318
-   PianoC4: https://en.wikipedia.org/wiki/Piano_key_frequencies
-   PianoC4just: https://en.wikipedia.org/wiki/Just_intonation
-   PowersOf2: https://oeis.org/A000079
-   PrimeNumbers: https://oeis.org/A000040 
-   Simple100: 100 to 3600
-   Triangular: https://oeis.org/A000217
