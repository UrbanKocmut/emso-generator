# Delavnica visual guide

The launcher should feel like a set of colorful, pressable objects floating above a sunny valley. The same colors identify each tool in the launcher, navigation, workspace and mobile dock.

## Screenshot references

These stills come from [Nintendo's Super Mario Bros. Wonder world gallery](https://www.nintendo.com/sg/switch/aqmx/world/index.html). They’re linked here for visual comparison. The app uses its own artwork and loads no assets from Nintendo.

| Screenshot | What to look for | How it appears in Delavnica |
| --- | --- | --- |
| [Pipe-Rock Plateau](https://www.nintendo.com/sg/switch/aqmx/assets/img/world/kingdom_area_movie_01.jpg) | Clear blue sky, cloud banks, rounded hills and flowers | The sky stays open behind the labels. Hills and flowers frame the outer edges. |
| [Fluff-Puff Peaks](https://www.nintendo.com/sg/switch/aqmx/assets/img/world/kingdom_area_movie_02.jpg) | Cool lavender shadows and bright upper edges | White rims and blue lower edges give the controls thickness. Pressing a tile shortens its shadow. |
| [Petal Isles](https://www.nintendo.com/sg/switch/aqmx/assets/img/world/kingdom_area_movie_04.jpg) | Light passing through rounded, translucent shapes | A large bubble surrounds the featured tool on phones. Small bubbles catch the light beside the desktop icons. |

## Captures from the app

[Desktop, 1280 × 720](../assets/screenshots/delavnica-wide.png) · [Phone, 390 × 844](../assets/screenshots/delavnica-mobile.png)

Keep the white panels light enough for dark labels. Reserve deep blue for the inset code and output displays. On phones, check that the featured badge clears Slovenian diacritics and that long option names remain readable in narrow forms.

## Motion references

The time links below point to [Nintendo's launch trailer](https://www.youtube.com/watch?v=XvQNlGKNC6o). Delavnica uses its own illustrations, CSS, browser animations and sounds.

| Watch | Movement | Where to try it in Delavnica |
| --- | --- | --- |
| [0:04](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=4s) | A running start, a line of collectibles and dust behind the runners | Open a desktop tool. Four glints follow the prop over an arc and small clouds puff out on landing. |
| [0:07](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=7s) | Downhill acceleration followed by a jump | Choose **Razvoj**. The tiles speed in sideways, overshoot, then brake. |
| [0:21](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=21s) | A waterfall lifts a platform | Swipe the featured tool on a phone. The bubble swells and sheds smaller bubbles as the prop rises. |
| [0:31](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=31s) | A traveling wave of colored blocks | Choose **Vsa** to send a wave through the tray. Open the phone tool switcher for a diagonal wave. |
| [0:32](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=32s) | A spinning transformation | Focus **XML** and look for the pause before the turn and the spiral of glints. |
| [0:44](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=44s) | A bright expanding rim changes the light across the scene | Change categories. Petals scatter, the ring opens and the valley turns violet briefly. |
| [0:48](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=48s) | Diagonal falling stars | Watch the sky behind the controls during the color change. |
| [0:51](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=51s) | The floor tilts | Move across a desktop tile. The highlights and tilt follow the pointer. |
| [1:01](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=61s) | The bright rim contracts around the reward | Run a tool successfully. The light closes around its prop. Live JSON edits only animate the output label. |
| [1:07](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=67s) | A raised finish marker and a brief celebration | Open **Lestvica** for a trophy shower and rolling standings. Return home after using a tool to see its crown land. |
| [1:17](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=77s) | Paired jumps, notes and coins | Turn sound off and on. Notes scatter from the speaker and the tool names jump in sequence. |

[Nintendo's course gallery](https://www.nintendo.com/my/switch/aqmx/wonder/index.html) shows bubbles, tilting terrain and shifting platforms. The [gameplay presentation](https://www.nintendo.com/au/news-and-articles/experience-the-unexpected-in-super-mario-bros-wonder-gameplay-presentation/) also shows a charged jump and a slow glide. These inspired the other two filters, **Generatorji** and **Datoteke**.

### The nine props

Hover or tab through the tray to see each prop in motion. The same gestures identify the props in tool headers and on smaller screens.

| Prop | Gesture | Accent |
| --- | --- | --- |
| EMŠO | Crouch and high jump | A ring of glints |
| SI DDV | A calculator rocks from side to side | Spinning coins |
| JWT | The lock lifts, snaps shut and settles | Two mint ripples |
| JSON | The cube tips around two axes | Colored blocks pull inward |
| CSV/QIF | The piggy bank hops twice | An arc of coins |
| PDF | Pages bank and glide | A fan of paper slips |
| XML | Tags wind up, spin and rebound | A spiral of stars |
| JWT+ | The key slides in and turns | Gold sparks |
| Slike | A wide frame contracts, then zooms back | Two expanding frames |

The pause button and the device's reduced motion setting both stop the animations. Effects are decorative and never need to finish before the next action. The app limits particle groups to three and clears them on navigation.

## Sound and motion

[Nintendo’s sound team](https://www.nintendo.com/sg/interview/aqmx/02.html) describes varying the pluck for a jump and waiting for the right point in an animation to play the sound. Listen to these moments in the trailer, then try the matching gestures in Delavnica. All 51 cues are original and synthesized locally.

| Trailer reference | Try it in Delavnica | Listen for |
| --- | --- | --- |
| [0:06 · quick pickups](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=6s) | SI DDV and CSV/QIF | Three bright coin taps follow the calculator. The piggy bank gets two springy hops, each with a small impact. |
| [0:30 · rising transformation](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=30s) | Switch filters | A rising sound follows the expanding halo. The four endings use a scale, a spring, wooden taps and fluttering paper. |
| [0:43 · bubble and chime](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=43s) | Tap the dots on the phone carousel or resume motion | Three bubbles bend upward, with the highest pop at the end. |
| [1:01 · shrinking ring](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=61s) | Run a tool | A descending swirl draws the prop's sound inward. All nine success cues resolve to the same pair of bells. An error drops in pitch instead. |
| [1:07 · reward](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=67s) | Open the trophy | Plucked notes climb to three sparkling bells. |
| [1:17 · jumps and landings](https://www.youtube.com/watch?v=XvQNlGKNC6o&t=77s) | Launch EMŠO and return home | A pluck lifts the card. The flying icon makes a soft impact when its animation finishes. Canceling the flight skips the impact. |

The [score](../src/ui/sound-bank.mjs) measures each attack in milliseconds from the action. The JWT lock snaps, the JWT+ key turns, JSON uses four wooden beats, PDF fans out in three rustles, XML spirals upward and Slike ends in a shutter click.

Sound starts with a deliberate action. After that, resting the mouse on a launcher card plays a quieter version if motion is enabled. Idle loops, automatic formatting and agent calls stay silent. The speaker switch stops playback immediately and stores the preference on this device.

### Background music

[Valley Breeze](../assets/audio/valley-breeze.mp3) is an original 32-bar loop at 80 BPM. The electric piano and bass support a plucked melody. A glassy lead takes over for the middle eight bars. The final notes and their reflections wrap into the first chord.

The first tool interaction or a tap on the note starts the track. The same player keeps its place across tools and pauses in hidden tabs. On devices with software volume control, it fades in and dips briefly under each action. The note toggles just the music. The speaker mutes everything and preserves the music preference.

## Landscape artwork

The built-in image generation tool created both backgrounds. The portrait uses the wide image as a visual reference. The shipped files are local WebP encodings of the originals.

<details>
<summary>Wide landscape prompt</summary>

[Wide background](../assets/igralnica/valley.webp)

```text
Use case: stylized-concept
Asset type: original panoramic background art for a playful 3D cartoon tool launcher, widescreen landscape 16:9.
Render a joyful, breezy, extremely polished colorful 3D console platform adventure environment as a clean background plate. Wide side-on view across a dreamy alpine flower valley floating high in a bright, saturated azure blue sky. Sky dominates the top 70%, deep clear cornflower blue at the top to luminous cyan at the horizon. Rounded creamy white billowing puffs of clouds, delicately shaded periwinkle, curl inward from both left and right edges, including wisps near the top corners. A sprinkling of tiny twinkling white diamond glints and a few floating translucent iridescent soap bubbles along the outer edges. Near the bottom, layers of velvety rolling green hills and teal, turquoise and lavender rounded gumdrop rock spires fade to misty blue. Tall gently curved glossy, thick rounded leaves, playful oversized little five-petal flowers in lemon yellow, coral pink and white, and lime green soft bushes frame the bottom corners up the very left and right outer edges. A few petal specks float in the breeze. Vivid rim lighting from above left, soft and lush shadows, tactile sculpted, charmingly chunky shapes, high-end cinematic 3D cartoon game art. Keep the broad central field airy, calm and almost empty, saturated blue. Focus all close-up scenic detail on the outer 10% left, right and bottom of the picture so it can frame content.
Full bleed. Only natural scenery. No characters, faces, logos, text, letters, UI, panels, buttons, frames, watermarks, buildings, pipes, or recognizable game assets.
```

</details>

<details>
<summary>Portrait landscape prompt</summary>

[Portrait background](../assets/igralnica/valley-portrait.webp)

```text
Use case: stylized-concept
Make a tall 9:19.5 portrait phone wallpaper rendition of the supplied original 3D cartoon flower valley artwork. Match the precise color palette, material finish, illumination and cheerful atmosphere. Recompose for the very tall frame. Top two thirds are rich azure blue and turquoise sky with a few round puffy clouds, twinkles, and floating soap bubbles near the side edges. Keep the center completely open and quiet. Layered blue mountains and rolling green hills near the bottom, detailed flowers on the bottom 8% and in the very corners with rounded chunky leaves as in the source. Keep all highlights concentrated on the left and right edges, clear center. Background art only, full bleed. No text, logos, HUD, UI, characters, or faces.
```

</details>
