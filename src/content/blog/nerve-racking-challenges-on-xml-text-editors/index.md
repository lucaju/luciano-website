---
title: "NERVE-racking Challenges on XML text editors"
coverImage: "../../projects/nerve/nerve.png"
coverAlt: "NERVE interface"
description: "A talk on the challenges of integrating named entity recognition and reconciliation into XML text editors, based on my work on NERVE and LEAF-Writer."
publishedAt: 2026-01-21
status: "published"
featured: true
author: Luciano Frizzera
keywords:
  - "dh"
  - "lincs"
  - "nerve"
  - "leaf-writer"
  - "ner"
  - "lod"
  - "tei"
  - "ai"
---

_Presented at the Canada–Brazil AI-in-scholcomm symposium, University of Victoria, Victoria, BC, Canada, 2026._

Tagging named entities is a labour-intensive process that can be assisted by AI tools. The LINCS project built NERVE (Named Entity Reconciliation Vetting Environment) to assist in identifying and linking named entities within XML documents. Using Natural Language Processing (NLP), NERVE improves efficiency and incorporates human judgment to ensure high-quality semantic markup and named-entity reconciliation. NERVE recognizes fragments of text that may represent named entities in documents, allowing you to review and accept, reclassify, or reject the candidate entities and match them to external identifiers. It supports TEI (Text-Encoding Initiative) XML markup and Web Annotations to create LOD (Linked Open Data) and contribute to the Semantic Web.

Nonetheless, this process is not straightforward. There are challenges related to keeping the integrity of the document and the accuracy of the tagging and linking processes. The document tags must be removed to avoid metadata and structural breaks and reinserted after the process, which can cause duplication of previously tagged entities and overlapping tags. The language model might not recognize entities, and linking candidates might not be appropriate for the document's context. Connecting TEI tags with Web Annotations is also a particularly complex problem, since there is no standardized practice.

In this talk, I will introduce [NERVE](https://nerve.lincsproject.ca) and describe the challenges we faced in developing the tool, particularly related to identifying and linking named entities within XML documents. I will also briefly discuss the plans for the next iteration, which uses Large Language Models (LLMs) and MCP (Model Context Protocol) to mitigate the problems we found, improve entity reconciliation, and enhance the user experience.
