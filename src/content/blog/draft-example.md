---
title: 草稿示例：这篇不会出现在网站上
description: 这是一篇草稿，用来演示 draft 字段。构建时会被排除。
pubDate: 2026-12-25
tags:
  - 草稿
draft: true
---

> **测试内容**：这是草稿示例。

如果你在网站首页、文章列表、标签页或 RSS 里看到这篇文章，说明草稿过滤没有生效。

把 front matter 里的 `draft` 改成 `false` 后重新构建，它才会发布。
