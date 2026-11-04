---
title: Automated Knowledge Base Construction 2027
display_title: "12th Workshop on<br>Automated Knowledge Base Construction"
layout: page-fullwidth
image:
  title: "https://www.akbc.ws/2027/assets/img/kyoto.jpg"
permalink: /
---

Co-located with [ACL 2027](https://2027.aclweb.org/) in Kyoto, Japan &mdash; **August 18 or 19, 2027**. The exact workshop day is TBD.

The Automated Knowledge Base Construction (AKBC) workshop brings together researchers and practitioners working on the construction, integration, and use of structured knowledge. Knowledge bases can provide factual grounding, provenance, and reliable reasoning for language technologies, including large language models.

AKBC continues a series of previous editions: as a workshop in [2026 at EMNLP](https://akbc.ws/2026), as an independent conference in [2022](https://akbc.ws/2022), [2021](https://akbc.ws/2021), [2020](https://akbc.ws/2020), and [2019](https://www.akbc.ws/2019); , [2017 at NIPS](https://akbc.ws/2017), in [2016 at NAACL](https://akbc.ws/2016), in [2014 at NIPS](https://akbc.ws/2014), in [2013 at CIKM](https://akbc.ws/2013), in [2012 at NAACL](https://akbc.ws/2012); and in 2010 as a stand-alone event in Grenoble, France.

<a id="shared-task"></a>

## Shared Task

AKBC 2027 will include a shared task on using large language models (LLMs) for knowledge base (KB) construction. See the [shared task page]({{ '/shared-task/' | relative_url }}) for the tentative timeline and further details.

<a name="dates"></a>

## Important Dates

Deadlines and other important dates: **TBD**.

<a name="speakers"></a>

## Keynote Speakers

<div class="speakers-grid">
{% for s in site.data.speakers %}
  <div class="speaker-card">
    <a href="{{ s.url }}" aria-label="{{ s.name }}'s website"><div class="speaker-photo-placeholder" aria-hidden="true">{{ s.initials }}</div></a>
    <div class="speaker-name"><a href="{{ s.url }}">{{ s.name }}</a></div>
    <div class="speaker-affil">{{ s.institution }}</div>
  </div>
{% endfor %}
</div>

<a name="organization"></a>

## Organizing Committee

<ul class="organizers-list">
{% for o in site.data.organizers %}
  <li>{% if o.url %}<a href="{{ o.url }}">{{ o.name }}</a>{% else %}{{ o.name }}{% endif %} ({{ o.location }})</li>
{% endfor %}
</ul>
