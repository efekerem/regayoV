# regayoV

A browser-based keyboard instrument built with static HTML, CSS, and JavaScript. No build step is required; the site can be hosted on GitHub Pages.

![Voyager Golden Record cover, photographed by NASA/JPL](https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg/500px-The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg)

Logo image: [Voyager Golden Record cover, NASA/JPL](https://commons.wikimedia.org/wiki/File:The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg), public domain.

## Run locally

Serve this folder over HTTP (for example, with `npx serve .`) and open the local address. The browser's audio engine starts after the first note is played. An internet connection is needed to load Tone.js and Open Sans.

## Add a tuning

Add a `.txt` file to `Tunings/` with a `Key` and `Frequency` header and one row for each of the 36 instrument keys. Use `Tunings/EmptyTemplate.txt` as a starting point. Frequencies are in hertz; use `0` for a silent key.

On GitHub Pages, the tuning menu discovers `.txt` files from the repository's `Tunings/` folder when the page loads. For local development or other hosts, add the new filename to `Tunings/index.json` as well. Choose **Edit** to adjust frequencies in the browser, then **Save** to download the current tuning as `NewTuning.txt`.

## Limitations

You cannot enter a value over 20.000 Hertz for any key. If you prepare a tuning with any key over "20000" value, that tuning will give an error to load and will not produce any sounds.

## Controls

- Play with the matching keys on your keyboard or click a key.
- Choose a tuning from the menu.
- Enable **Edit** to change frequencies without playing notes.
- Enable **Sustain** to let released notes fade out over three seconds.
- Use the switch in the top-right corner to change themes.

## Random references

https://pianointune.blogspot.com/2010/08/musical-note-frequencies.html 
https://en.wikipedia.org/wiki/List_of_integer_sequences
