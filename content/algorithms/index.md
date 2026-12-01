---
title: Algorithms
comments: false
---

## Pick a thread

- **String matching** — start with the [[data-structures/lps-array|LPS Array]], then explore [[kmp-algorithm|KMP]] and the [[z-algorithm|Z Algorithm]].
- **Data structures** — explore how a [[data-structures/skiplist|Skip List]] adds fast search to linked lists.
- **Geometry** — build a [[convex-hull|Convex Hull]] with Andrew’s monotone chain algorithm.

## Browse the notebook

Switch between all notes and data structures below. This index grows automatically as notes are added.

```base
filters:
  and:
    - file.inFolder("algorithms")
    - file.ext == "md"
    - file.name != "index"
formulas:
  note: file.asLink(title)
  section: 'if(file.inFolder("algorithms/data-structures"), "Data structures", "Algorithms")'
properties:
  formula.note:
    displayName: Note
  formula.section:
    displayName: Topic
  date:
    displayName: Written
views:
  - type: table
    name: All notes
    order:
      - formula.note
      - formula.section
      - date
    sort:
      - property: title
        direction: ASC
  - type: table
    name: Data structures
    filters:
      and:
        - file.inFolder("algorithms/data-structures")
    order:
      - formula.note
      - date
    sort:
      - property: title
        direction: ASC
```
