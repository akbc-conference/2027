---
title: Automated Knowledge Base Construction 2027
display_title: "12th Workshop on<br>Automated Knowledge Base Construction"
layout: page-fullwidth
header:
  image_fullwidth: "kiyomizu-dera-2016.jpg"
  image_position_y: 43
permalink: /
---

Co-located with [ACL 2027](https://2027.aclweb.org/) in Kyoto, Japan &mdash; **August 18 or 19, 2027**.

The Automated Knowledge Base Construction (AKBC) workshop brings together researchers and practitioners working on the construction, integration, and use of structured knowledge. Knowledge bases can provide factual grounding, provenance, and reliable reasoning for language technologies, including large language models.

AKBC continues a series of previous editions: as a workshop in [2026 at EMNLP](https://akbc.ws/2026), as an independent conference in [2022](https://akbc.ws/2022), [2021](https://akbc.ws/2021), [2020](https://akbc.ws/2020), and [2019](https://www.akbc.ws/2019); , [2017 at NIPS](https://akbc.ws/2017), in [2016 at NAACL](https://akbc.ws/2016), in [2014 at NIPS](https://akbc.ws/2014), in [2013 at CIKM](https://akbc.ws/2013), in [2012 at NAACL](https://akbc.ws/2012); and in 2010 as a stand-alone event in Grenoble, France.

<a id="shared-task"></a>

## Shared Task

AKBC 2027 will include a shared task on using large language models (LLMs) for knowledge base (KB) construction. See the [shared task page]({{ '/shared-task/' | relative_url }}) for the tentative timeline and further details.

<a name="dates"></a>

## Important Dates

| Event | Date |
| --- | --- |
| Call for workshop papers | January 2027 |
| Direct paper submission deadline | April 2027 |
| Pre-reviewed ARR commitment deadline | April 2027 |
| Notification of acceptance | May 2027 |
| Camera-ready paper due | June 2027 |
| Workshop date | August 18 or 19, 2027 |

<a name="speakers"></a>

## Tentative Keynote Speakers

<div class="speakers-grid">
{% for s in site.data.speakers %}
  <div class="speaker-card">
    {% if s.thumbnail %}<a href="{{ s.url }}"><img src="{{ site.baseurl }}/assets/img/{{ s.thumbnail }}" alt="{{ s.name }}"></a>{% endif %}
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

*Cover photo: [Kiyomizu-dera, Kyoto, November 2016](https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto,_November_2016_-02.jpg) by [Martin Falbisoner](https://commons.wikimedia.org/wiki/User:Martin_Falbisoner), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized and cropped for the banner; the photo remains available under the same licence.*
