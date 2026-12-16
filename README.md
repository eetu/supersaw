# supersaw

**▶ [Live demo](https://eetu.github.io/supersaw/)**

A synthesizer that runs entirely in the browser. Its sound starts from a supersaw
oscillator, which stacks seven detuned sawtooth waves the way
[Szabó's 2010 thesis](https://www.nada.kth.se/utbildning/grukth/exjobb/rapportlistor/2010/rapporter10/szabo_adam_10131.pdf)
describes. You shape it with an ADSR envelope, distortion and glide, and play it
from the computer keyboard or a 16-step sequencer.

## Develop

```sh
./install-hooks.sh   # once after cloning
cd frontend
yarn install
yarn dev             # http://localhost:5173
yarn validate        # typecheck, lint and format
```

Use the Node version in `frontend/.node-version`. Yarn is included in the
repository.

The container image serves the same app with nginx on port 3013:

```sh
docker build -t supersaw .
docker run -p 3013:3013 supersaw
```

[CLAUDE.md](CLAUDE.md) describes how the code is organised.
