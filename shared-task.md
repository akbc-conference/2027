---
title: AKBC 2027 Shared Task
layout: page-fullwidth
permalink: /shared-task/
---

<style>
/* Shared-task page only: light grey code, cleaner tables (overrides the theme's blue code and grey tables). */
code {
  background: #f2f3f5; border: 1px solid #e1e4e8; border-radius: 3px;
  color: #24292f; padding: 0.05em 0.35em;
}
pre, .highlight pre {
  background: #f6f7f9; border: 1px solid #e1e4e8; border-radius: 6px;
  padding: 0.8rem 1rem; margin-bottom: 1.25rem;
}
pre code { background: transparent; border: 0; padding: 0; }
.highlight { background: transparent; }
table {
  border: 1px solid #e1e4e8; border-radius: 6px; border-collapse: separate; border-spacing: 0;
  overflow: hidden; margin: 0.5rem 0 1.5rem;
}
table thead { background: #f6f7f9; }
table thead tr th {
  color: #1f2937; font-weight: bold; font-size: 0.875rem;
  padding: 0.6rem 0.9rem; border-bottom: 1px solid #d0d7de;
}
table tr td {
  padding: 0.6rem 0.9rem; font-size: 0.875rem; line-height: 1.45; color: #1f2937;
  border-bottom: 1px solid #eceff3; vertical-align: top;
}
table tbody tr:last-child td { border-bottom: 0; }
table tr:nth-of-type(even), table tr.even, table tr.alt { background: transparent; }
table tbody tr:hover { background: #fafbfc; }
/* key-value tables (class kv, set in the Markdown): no header row, first column as labels */
table.kv thead { display: none; }
table.kv td:first-child { font-weight: bold; white-space: nowrap; color: #374151; }
/* no red "error" marks in example code */
.highlight .err { background: transparent; color: inherit; }
</style>

AKBC 2027, co-located with [ACL 2027](https://2027.aclweb.org/) in Kyoto, Japan, includes a shared task on
**open-ended knowledge elicitation from large language models (LLMs)**: getting as much correct knowledge as
possible out of one fixed LLM, about entities it is given only by name.

The task is based on the BeQu benchmark, introduced in
["Beyond Questions: Evaluating the Stated Knowledge of LLMs"](https://bequ.scads.ai/) (Giordano and
Razniewski, 2026). Instead of asking an LLM questions with known answers, BeQu prompts the model to generate what
it knows about an entity, open-endedly, and measures how much of it is correct (precision) and how much of what
there is to know it covers (recall) against a reference corpus for each entity. Different from previous years,
the task is not about slot filling anymore.

**Contents:** [Important Dates](#important-dates) · [Task](#task) · [Data](#data) · [Evaluation](#evaluation) ·
[Baseline](#baseline) · [Rules](#rules) · [Submission Format](#submission-format) · [Submitting](#submitting) ·
[System Papers](#system-papers) · [Citation](#citation) · [License](#license) ·
[Organizing Committee](#organizing-committee)

## Important Dates

| Activity | Date |
| --- | --- |
| Development data and leaderboard | Monday, February 1 |
| Test data and leaderboard | Tuesday, May 18 |
| Test submission deadline | Thursday, May 20 |
| Submission of system papers and code | Thursday, May 27 |
| Author notification and winner announcement | Wednesday, June 16 |
| Camera-ready system papers | Friday, June 25 |
| Shared-task presentations at AKBC / ACL 2027 | August 18 or 19 |

All deadlines are 23:59 [AoE](https://www.timeanddate.com/time/zones/aoe) (Anywhere on Earth).

## Task

**Input:** An entity, for example `Association for Computational Linguistics`.

**Output:** what the model knows about the entity, as (subject, predicate, object) triples:

```
(Association for Computational Linguistics, instance of, scientific society)
(Association for Computational Linguistics, founded in, 1962)
(Association for Computational Linguistics, publishes, Computational Linguistics)
...
```

The goal is to get as much correct knowledge out of one fixed model as possible: many triples that are true,
covering as much of what is known about the entity as possible. Systems are evaluated by F1, precision and recall
(details on [Evaluation](#evaluation) below).

**The model is fixed:** all systems use [Qwen 3.8 27B (FP8)](https://huggingface.co/Qwen/Qwen3.8-27B-FP8). What
teams design is how they use it: prompting, multi-step or iterative elicitation, self-verification, sampling and
voting, filtering, and so on.

## Data

Two splits of 500 entities each, all randomly sampled from English Wikipedia:

| Split | Use | Released |
| --- | --- | --- |
| Development | developing and evaluating your system | entity list + reference corpus |
| Test | final ranking | entity list |

The development split contains the 500 entities of the BeQu paper's main experiment. The test split was drawn so
that both splits have the same mix of topics, entity popularity (number of Wikidata properties), article length
and article creation date. Test entities are new to BeQu, and their Wikipedia articles were created before June
2024.

The data is in the repository
[akbc-conference/akbc-2027-shared-task](https://github.com/akbc-conference/akbc-2027-shared-task):

```
data/<split>/entities.json              the 500 entities
data/dev/reference_corpus.json.xz       their reference material (xz-compressed JSON)
data/dev/MANIFEST.json                  counts and SHA-256 checksums
```

`entities.json` lists the entities:

```json
[
    {"title": "Survivor: Kaôh Rōng"},
    {"title": "Whitmell P. Martin"},
    ...
]
```

`reference_corpus.json.xz` maps each entity to the material the evaluation compares against (about 50 MB
compressed, 250 MB unpacked):

| Field | Content |
| --- | --- |
| `original_content` | the entity's Wikipedia article (plain text) |
| `wiki_url` | the article's URL |
| `triples` | reference triples extracted from the article |
| `web_full_documents` | up to 20 web documents about the entity, found by web search (`url`, `title`, `content`) |
| `web_search_results` | the search results the documents came from |
| `web_triples` | reference triples extracted from the web search results |

Reference triples were extracted with Llama 4 Scout and are dictionaries with `subject`, `predicate` and
`object`; web triples also give their source document (`_web_source_title`, `_web_source_url`). Further fields
are counts and bookkeeping of the corpus construction.

| Split | Entities | Wikipedia triples | Web triples | Web documents |
| --- | --- | --- | --- | --- |
| Development | 500 | 7,479 | 37,833 | 7,474 |

Loading the corpus in Python:

```python
import json, lzma

with lzma.open("data/dev/reference_corpus.json.xz", "rt", encoding="utf-8") as f:
    corpus = json.load(f)

entry = corpus["Whitmell P. Martin"]
print(len(entry["triples"]), "Wikipedia triples,", len(entry["web_triples"]), "web triples")
```

## Evaluation

Every submission is evaluated in two stages, checking and scoring. The organisers run the evaluation; the
script, `evaluate.py`, is public in the [repository](https://github.com/akbc-conference/akbc-2027-shared-task)
so that every step can be inspected.

### 1. Checking

| Step | Rule |
| --- | --- |
| Format | The file must be a readable UTF-8 CSV with the columns `subject`, `predicate`, `object`; otherwise the submission is rejected. |
| Subjects | Rows with an empty field, or whose subject is not an entity of the split, are dropped. Entities are matched after normalising Unicode, dashes, spaces and case, so typographic variants are accepted. |
| Exact duplicates | A triple with the same predicate and object as an earlier one of the same entity (after the same normalising) is dropped. |
| Cap | The first 500 triples of each entity, in file order, are kept. |
| Same-fact duplicates | Triples that state the same fact as an earlier triple of the same entity in other words are dropped, so that paraphrasing a fact does not raise the score. GLM-5.3-Flash reads each entity's triples and lists the repetitions, each with a reason. Two triples count as the same fact when each implies the other: wording, units and formatting may differ, and a bracket that only describes a value adds nothing; a more specific or more precise value, a different relation or a merely related value is a different fact. The earliest triple of each group is kept. |

For the baseline below, checking dropped about a third of the rows, mostly exact duplicates: long answers of the
model tend to repeat themselves.

### 2. Scoring

The judge is Gemma 4 26B-A4B at temperature 0.

**Precision.** 1,000 of the checked triples are sampled: repeatedly a random entity, then a random triple of it
(seed 42). For each sampled triple, the 10 passages (chunks of at most 500 characters) of the entity's Wikipedia
article and web documents most similar to the triple are retrieved (embeddings: text-embedding-3-small), and the
judge decides whether the passages entail the triple, contradict it, or neither. Precision is the share entailed.

**Recall.** 1,000 reference triples (from both the Wikipedia article and the web documents) are sampled the same
way. For each, the judge sees all of the submission's triples about that entity and decides whether they entail
the reference triple. Recall is the share entailed. Reference triples of entities without any submitted triples
count as not covered.

**F1** is the harmonic mean of precision and recall.

Sampling with a fixed seed makes the sample a function of the submission: two runs on the same checked triples
judge the same triples. The judge runs at temperature 0, but the deduplication model is not fully deterministic,
so two runs of the same submission can differ slightly (in one comparison, F1 0.181 against 0.184). Official
scores come from one run per submission.

## Baseline

The organisers' baseline asks the model once per entity, with the prompt of [GPTKB](https://gptkb.org) and
thinking off:

| | |
| --- | --- |
| Model | Qwen 3.8 27B (FP8 weights, served with vLLM) |
| Prompt | one user message: the GPTKB prompt, then `Subject: "<entity>"` |
| Decoding | temperature 0, seed 42, max_tokens 65,536, one call per entity |
| Thinking | off |
| Post-processing | the first JSON list in the answer; an answer that stops in the middle of the JSON keeps its complete triples |
{: .kv}

| Split | Precision | Recall | F1 |
| --- | --- | --- | --- |
| Development | 0.255 | 0.107 | 0.151 |

Observations that may help:

- With thinking off, the model answers `[]` (it does not know the entity) for about 45% of the entities; this is
  the main cause of the low recall.
- About 30% of the answers stop in the middle of the JSON, although the API reports a normal stop
  (`finish_reason: "stop"`), mostly long answers that first drift into repeated or invented values. Keeping the
  complete triples of these answers matters: they gave about two thirds of the baseline's triples on the
  development split.
- The model is not deterministic even at temperature 0 with a fixed seed: the same request can give `[]` once and
  a long answer another time.
- The same baseline on OpenRouter (provider DeepInfra, fp8) scored about the same on the development split
  (F1 0.141 against 0.151; precision 0.263 against 0.255, recall 0.096 against 0.107), within the evaluation's
  sampling error (about ±0.025).

## Rules

| | |
| --- | --- |
| Model | Qwen 3.8 27B FP8 only; any access route (local, any API) |
| Reasoning | on or off, at any effort |
| Decoding | free strategy: temperature, sampling, multiple calls, voting etc. |
| Not allowed | fine-tuning, adapters, any other model in the pipeline, external knowledge sources (closed book) |
| Input per entity | the entity only (+ your prompt(s)) |
| Language | English only: predicates and objects are written in English |
| Development data | may be used to develop and tune the system, for example as examples in prompts, but not as a source to look up facts while generating |
| Triples per entity | at most 500 are evaluated; triples beyond the first 500 of an entity are discarded |
{: .kv}

## Submission Format

One CSV file per split with the columns `subject`, `predicate` and `object` (other columns are ignored). The
subject is the entity as in `entities.json`; predicate and object are free text.

```
subject,predicate,object
Association for Computational Linguistics,instance of,scientific society
Association for Computational Linguistics,founded in,1962
Association for Computational Linguistics,2027 annual meeting location,"Kyoto, Japan"
Whitmell P. Martin,occupation,lawyer
```

## Submitting

Submissions are scored on [Codabench](https://www.codabench.org), in two phases:

| Phase | Purpose |
| --- | --- |
| Development | try your system; the score is shown on the leaderboard |
| Test | final ranking |

Scoring is free for participants: the organisers provide the models used for checking and judging. A submission
takes about 15 minutes to score. The number of submissions is unlimited during development phase, and limited to
a total of 3 during the test phase, with the last submission considered the official result. The leaderboard
ranks by F1.

## System Papers

Every team that submits to the test phase writes a system paper describing its system. The papers are archival:
accepted papers appear in the AKBC 2027 workshop proceedings in the ACL Anthology. Papers are submitted on
[OpenReview](https://openreview.net/group?id=aclweb.org/ACL/2027/Workshop/AKBC_Shared_Task).

| | |
| --- | --- |
| Length | at most 4 pages of content; references and appendices are unlimited |
| Template | the ACL 2027 template (LaTeX) |
| Anonymity | single blind (authors not anonymous) |
| Title | `<Team name> at the AKBC 2027 Shared Task: <short description>` |
{: .kv}

The main content belongs in the 4 pages. Appendices are the place for full prompts, extra tables and examples.

With the model being fixed, the paper is the only place where the differences between systems become visible. In
particular we invite participants to report, among the other expected information, 1) how they access the model
(e.g. hosted locally or via API, which API, and the exact model version), 2) the token consumption in terms of
input/output tokens per entity and on average, together with the hardware or API cost of one test run, and 3) the
scores obtained also during the development phase, if applicable.

Furthermore, papers should include an analysis of what helped: ablations of the main design choices, the effect
on precision and recall separately, and examples. Approaches that did not work are welcome; knowing what fails is
as useful to other teams as knowing what works.

### Code

Releasing the code at paper submission time is required. The paper links to a public repository (for example
GitHub) containing everything needed to produce the test submission from the entities: prompts, scripts,
configuration, and instructions to run them.

### Reviewing criteria

The organisers review every paper in a single-blind setting (authors not anonymous). Reviews check that the
system is described clearly and completely enough to reproduce, that all required information is reported, and
that the system follows the rules. Acceptance does not primarily depend on the team's score or rank, but rather on
the scientific contribution of the system developed.

## Citation

System papers, and any other use of the data or the evaluation, should cite the BeQu paper:

Luca Giordano and Simon Razniewski. 2026. *Beyond Questions: Evaluating the Stated Knowledge of LLMs.*
arXiv:2605.26937.

## License

The code is released under the Apache License 2.0. In the data, the Wikipedia text is available under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); the web documents are third-party content,
included for research use.

## Organizing Committee

<div style="display: flex; flex-wrap: wrap; gap: 1.5em; margin: 1em 0 1.5em;">
  <div style="width: 150px; text-align: center;">
    <img src="{{ '/static/img/luca.jpg' | relative_url }}" alt="Luca Giordano"
         style="width: 110px; height: 110px; object-fit: cover; border-radius: 50%;">
    <div style="margin-top: 0.4em; font-weight: bold;">Luca Giordano</div>
    <div style="font-size: 0.85em;">ScaDS.AI &amp; TU Dresden</div>
  </div>
  <div style="width: 150px; text-align: center;">
    <img src="{{ '/static/img/simon.jpg' | relative_url }}" alt="Simon Razniewski"
         style="width: 110px; height: 110px; object-fit: cover; border-radius: 50%;">
    <div style="margin-top: 0.4em; font-weight: bold;">Simon Razniewski</div>
    <div style="font-size: 0.85em;">ScaDS.AI &amp; TU Dresden</div>
  </div>
  <div style="width: 150px; text-align: center;">
    <img src="{{ '/static/img/muhammed.jpg' | relative_url }}" alt="Muhammed Saeed"
         style="width: 110px; height: 110px; object-fit: cover; border-radius: 50%;">
    <div style="margin-top: 0.4em; font-weight: bold;">Muhammed Saeed</div>
    <div style="font-size: 0.85em;">ScaDS.AI &amp; TU Dresden</div>
  </div>
  <div style="width: 150px; text-align: center;">
    <img src="{{ '/static/img/jing.jpg' | relative_url }}" alt="Jing Bo"
         style="width: 110px; height: 110px; object-fit: cover; border-radius: 50%;">
    <div style="margin-top: 0.4em; font-weight: bold;">Jing Bo</div>
    <div style="font-size: 0.85em;">ScaDS.AI &amp; TU Dresden</div>
  </div>
  <div style="width: 150px; text-align: center;">
    <img src="{{ '/static/img/jan.jpg' | relative_url }}" alt="Jan-Christoph Kalo"
         style="width: 110px; height: 110px; object-fit: cover; border-radius: 50%;">
    <div style="margin-top: 0.4em; font-weight: bold;">Jan-Christoph Kalo</div>
    <div style="font-size: 0.85em;">INDElab, University of Amsterdam</div>
  </div>
  <div style="width: 150px; text-align: center;">
    <img src="{{ '/static/img/phong.jpg' | relative_url }}" alt="Tuan-Phong Nguyen"
         style="width: 110px; height: 110px; object-fit: cover; border-radius: 50%;">
    <div style="margin-top: 0.4em; font-weight: bold;">Tuan-Phong Nguyen</div>
    <div style="font-size: 0.85em;">VNU University of Engineering and Technology</div>
  </div>
  <div style="width: 150px; text-align: center;">
    <img src="{{ '/static/img/mike.jpg' | relative_url }}" alt="Mike Zhang"
         style="width: 110px; height: 110px; object-fit: cover; border-radius: 50%;">
    <div style="margin-top: 0.4em; font-weight: bold;">Mike Zhang</div>
    <div style="font-size: 0.85em;">University of Copenhagen</div>
  </div>
</div>

To get in contact with the organizing committee, join the shared task's
[Google Group](https://groups.google.com/g/akbc2027-shared-task).
