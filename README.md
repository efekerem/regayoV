# regayoV

:artificial_satellite: .-. . --. .- -.-- --- ...- :comet: 

A browser-based keyboard instrument inspired by the [Voyager Golden Record](https://en.wikipedia.org/wiki/Voyager_Golden_Record) and Emir Minas :sunny:

While most online midi/sf2 instruments take the piano as the visual guide :musical_keyboard: and then add the option to press physical keyboard keys of a user's device as an input for the virtual piano; **regayoV** builds it backwards: The 36 keys of the device keyboard is _the_ instrument, and the user chooses which key plays what frequency.

Play it here:
## :heart: [efekerem.github.io/regayoV](https://efekerem.github.io/regayoV/) :heart:

![light-mode](https://github.com/efekerem/regayoV/blob/main/Screenshots/regayoV-screenshot-light.png)

![dark-mode](https://github.com/efekerem/regayoV/blob/main/Screenshots/regayoV-screenshot-dark.png)

## :dvd: Logo 

![Voyager Golden Record cover, photographed by NASA/JPL](https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg/330px-The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg)

Logo image credits: [Voyager Golden Record cover, NASA/JPL](https://commons.wikimedia.org/wiki/File:The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg), public domain.

## :fork_and_knife: Fork and modify, run on GitHub Pages or locally

The instrument is built with static HTML, CSS, and JavaScript, and it can be hosted on GitHub Pages. Just fork the whole repository, deploy Pages from the settings, add or change tunings as you wish (see below).

You can also serve this folder over HTTP (for example, with `npx serve .`) and open the local address. The browser's audio engine starts after the first note is played. An internet connection is needed to load [Tone.js](https://github.com/Tonejs/Tone.js/) and Open Sans.

### :musical_note: Add a tuning

When you host this instrument locally, or fork it on your own GitHub Pages, you can also change the list of Tunings it plays.

Add a `.txt` file to `Tunings/` with a `Key` and `Frequency` header and one row for each of the 36 instrument keys. Use `Tunings/EmptyTemplate.txt` as a starting point. Frequencies are in hertz; use `0` for a silent key.

On GitHub Pages, the tuning menu discovers `.txt` files from the repository's `Tunings/` folder when the page loads. For local development or other hosts, add the new filename to `Tunings/index.json` as well. Choose **Edit** to adjust frequencies in the browser, then **Save** to download the current tuning as `NewTuning.txt`.

Please do share interesting Tunings you create with me by email eksozeri@hotmail.com or [submit them as an issue to be added in this project here](https://github.com/efekerem/regayoV/issues/new/choose).

## :control_knobs: Controls

- Choose a tuning from the menu (`PianoC4` is chosen by default).
- Press the matching keys on your keyboard or click a key with your mouse.
- Enable **Edit** to change frequencies without playing notes.
- Enable **Sustain** to let released notes fade out over three seconds.
- Use the switch in the top-right corner to change themes.

## :heavy_division_sign: Limitations

This instrument uses [Tone.js](https://github.com/Tonejs/Tone.js/) web audio framework and cannot produce sounds over 20.000 Hz. Therefore you cannot enter a value over "20000" for any key. 

For your own local instance, if you prepare a tuning file with a key over "20000" value, that tuning will give an error to load and will not produce any sounds.

## :children_crossing: References and inspiration

- [Tone.js](https://github.com/Tonejs/Tone.js/)
- https://pianointune.blogspot.com/2010/08/musical-note-frequencies.html
- https://en.wikipedia.org/wiki/List_of_integer_sequences

## :1234: Notes on Tunings

-   1regayoV: Voyager 1 spacecraft's journey within the solar system in 36 key steps, from Earth Launch (September 1977 at 1.008 AU = 1 (keyboard "Z") --> 20.00 Hz) to Heliopause Crossing—the plasma boundary where the solar wind ends and interstellar space begins (Aug 2012 at 121.600 AU = 36 (key "0") --> 20,000.00 Hz).
-   2regayoV: Voyager 2 spacecraft's journey within the solar system in 36 key steps, from Earth Launch (August 1977 at	1.012 AU = 1 (keyboard "Z") --> 20.00 Hz) to Heliopause Crossing (November 2018 (Heliopause) 119.000 AU = 36 (key "0") --> 20,000.00 Hz).
-   EmptyTemplate: Produces no sounds. Use this as a template to map 36 keys with frequencies in your custom instrument tuning.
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
-   Simple100: 100 Hz to 3600 Hz in 36 steps
-   Triangular: https://oeis.org/A000217

## :scroll: Story

On December 27, 2026, a dark, spherical object the size of a football entered Earth's atmosphere near the South Pole. Strangely undetected by meteorite monitoring satellites, it was discovered by a field team from the Antarctic Climate Research (ANC) during a routine patrol. Along with other meteorites collected from the region, the ANC shipped the object to the European Space Agency (ESA) campus near Leiden, Netherlands—one of the world's leading institutions for meteorite research.

Upon initial examination, ESA researchers made an unprecedented decision to expand their team with NATO experts. The reason: the meteorite appeared to be of artificial origin. It featured a hard outer shell, which had mostly remained intact during its fiery descent, and an inner core of mineral rock riddled with cracks, as revealed by ultrasound imaging.

After three months of exhaustive tests and experiments, the research team reported findings that mirrored their initial assessment: the object consisted of a dense, black, granitic outer layer encasing a core of pure white, lighter mineral rock. Upon carefully cutting through the shell, scientists observed that the cracks within the white rock followed no identifiable pattern related to pressure or stress, suggesting they were unlikely to have formed on impact. One researcher described the coating as “purposefully built.”

Despite the research team's recommendation to disclose their findings to the public, NATO experts urged ESA leadership to maintain secrecy until “all options are considered.” However, a leak to the press soon forced ESA to hold a press conference, officially confirming their discovery and sharing further details with the scientific community via a dedicated section on their website.

The announcement ignited global curiosity. Photographs of the object flooded science magazines, they dubbed it "Regayov" ("Voyager" spelled backward), after a columnist likened it to the Voyager program's 1977 interstellar messages. Enthusiasts swarmed ESA's online forums, speculating about Regayov's possible meaning, while governments dispatched research teams to Leiden, none yielding significant breakthroughs.

Two months later, a Canadian architect published a 3D model of Regayov on his blog. Hobbyists worldwide began 3D-printing replicas, sharing selfies and videos of their playful experiments. One viral clip, titled “Yue Qin, 8-m-o, plays Regayov,” featured a Taiwanese girl rolling the model on the floor and attempting to bite it.

The public's fascination inspired social scientists to study human-Regayov interactions. The Organisation of Nordic Preschool Teachers (ONPREST) persuaded ESA to allow toddlers to engage with the real object, citing its proven safety through rigorous chemical testing.

Regayov was relocated to a special ESA training facility, where toddlers played with it under the watchful eyes of pedagogy researchers. With parental consent, videos of the children’s interactions were shared online. Yue Qin and her family received a special invitation, with footage of the infant joyfully handling the original Regayov capturing headlines worldwide.

Weeks of vigorous play brought an unexpected development: small pieces, roughly the size of a baby’s fist, began breaking off from Regayov. ESA’s astro-mineralogy department attributed this to the toddlers' saliva accelerating the rock's natural fissuring process, simulating centuries of erosion.

To prevent choking hazards, all detached fragments were collected, analyzed, and placed in aluminum containers for display in museums across the globe. During a routine border inspection in Mexico, a security guard accidentally dropped one container and noticed that the fragments produced a distinct musical tone upon impact.

Following this revelation, ESA's dedicated Regayov website began listing each fragment’s tonal properties alongside its physical and chemical characteristics. The largest core piece, notably, produced the lowest frequency. ESA further captivated the public by releasing a video of a renowned Ghanaian lithophonist performing a piece using all the Regayov fragments.

The fragments' mysterious tones sparked a frenzy among amateur mathematicians and musicologists. Analysis revealed that while the fragments produced an ordered sequence of frequencies, they did not correspond to any known musical scale or integer sequence on Earth.

This alien scale, soon stylized as regayoV, inspired composers worldwide. Their creations, performed in concerts globally, enthralled audiences of all ages—their performances accompanied by the delightful sounds of children laughing, crying, and singing along.
