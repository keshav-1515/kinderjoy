# Opening animation assets

The originally supplied `public/assets/creation/` artwork contains standing full-body poses only. It did not include a seated Krishna pose, a three-quarter-away flute pose, transition frames, or a layered character rig.

To implement the corrected opening, a new transparent five-stage seated turn sheet was generated from the supplied character references and saved as:

- `public/assets/creation/krishna-seated-turn-v1.png`

The sheet contains back-facing flute, three-quarter-back pause, side-profile lowered-flute, three-quarter-front, and front-facing smile poses. The website cross-fades only between these real illustrated viewpoints over 6.27 seconds; it does not rotate, mirror, stretch, or warp a static image. The original yellow butterfly remains a separate animated element and follows an authored shoulder-anchor path throughout the turn.

A fully articulated film rig with separately controlled eyes, eyelids, mouth, hair, arms, flute, torso, garland, shawl, and cloth would still be required for finer sub-frame acting such as independent blinking or cloth simulation.
