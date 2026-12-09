---
title: "NERVE: Named Entity Reconciliation Vetting Environment"
coverImage: "../../projects/nerve/nerve.png"
coverAlt: "NERVE interface"
description: "NERVE helps people new to Linked Open Data find entities in their documents and match them to authority URIs. I presented NERVE and LEAF-Writer at Making Links, University of Guelph, 2023."
publishedAt: 2023-05-05
status: "published"
featured: true
author: Luciano Frizzera
keywords:
  - "dh"
  - "lincs"
  - "nerve"
  - "ner"
  - "lod"
  - "software"
  - "web-annotation"
---

_Presented as "LEAF-Writer & NERVE and things in between" at Making Links: Connections, Cultures, Contexts, University of Guelph, May 5–7, 2023._

**NERVE** is an application that performs Named Entity Recognition (NER), allowing users new to Linked Open Data (LOD) to find and match entities in a document. NERVE suggests relevant Uniform Resource Identifiers (URIs) for entities, so users can match each entity to an authority and turn their document into LOD.

## How it works

1. Upload or paste a document (plain text or XML).
2. NERVE identifies people, places, organizations, and other entities.
3. For each entity, it suggests candidate URIs from authorities.
4. You vet each suggestion: accept, reject, or search for a better match.
5. Export the document with links, or as web annotations.

NERVE is part of the Linked Infrastructure for Networked Cultural Scholarship ([LINCS Project](https://lincsproject.ca)) and is funded by the Canada Foundation for Innovation ([CFI](https://www.innovation.ca)). It shares components with [LEAF-Writer](https://leaf-writer.leaf-vre.org), which I also develop.

Try it: [nerve.lincsproject.ca](https://nerve.lincsproject.ca) · Code: [GitLab](https://gitlab.com/calincs/conversion/nerve)
