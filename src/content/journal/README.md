<!-- This file is ignored by the site. -->
# Journal entries

Every `.md` file in this folder (except this README) becomes an article at
`/journal/<file-name>`. Start each file with a front-matter block:

```
---
title: Your title
date: 2026-12-01
category: Essay            # Essay | Travel | Technical | Notes
excerpt: One or two sentences shown on the journal index.
cover: /images/journal/your-image.jpg   # optional
coverAlt: Description of the image       # optional
featured: true             # optional – shown as the lead story
sample: true               # remove once it's a real entry
---
```

Then write the article in Markdown below it.
