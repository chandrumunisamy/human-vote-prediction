# Predicting human votes

One hundred people read the same pair of sentences. Some think the second follows from the first. Others see a contradiction or too little information to decide. Can a model predict the split?

[Compare votes](https://chandrumunisamy.github.io/human-vote-prediction/) · [3D explorer](https://chandrumunisamy.github.io/human-vote-prediction/landscape.html) · [Project report](docs/review2/report/report_review2.pdf) · [Reproduce the study](REPRODUCE.md)

## Try one example

Read the sentences and decide how you would vote. Switch between **Written answers**, **Label probabilities** and **Hidden states**. The bars compare human votes with predictions. Lower divergence means a closer match.

## Results

The study used five frozen language models on **1,275 ChaosNLI-MNLI development examples**. Each example has 100 judgments. A separate predictor learned to estimate the distribution from each kind of input.

| Input | Mean Jensen–Shannon divergence in bits |
| --- | ---: |
| Written answers | 0.0560 |
| Label probabilities | 0.0460 |
| Hidden states | 0.0402 |

The hidden-state predictor reduced mean divergence by about 28% relative to written answers. These are development results. The separate 321-item test split remains unscored.

## Run locally

Run `python -m http.server 8001 --directory docs` and open [localhost](http://localhost:8001/). This uses saved results. No model download is needed.

## Where to start reading

1. [votes.js](docs/votes.js) compares human votes with estimated counts.
2. [metrics.py](ladder/metrics.py) calculates disagreement. Read `votes_misplaced` before `jsd2`.
3. [crossfit.py](ladder/crossfit.py) keeps examples with the same premise in the same fold.

This was a group final-year project at IIITDM Kurnool. Chandru Munisamy designed the study, ran feature extraction and led experiments under faculty supervision. The public repository includes selected examples and aggregate results. Full datasets and feature caches are excluded.
