# Patrick Wong 的个人主页

这是 Patrick Wong 的个人网站，页面为简体中文、香港繁体中文和英文。第一次打开为英文。在语言菜单里选过的语言会记住。

线上地址：<https://orca121.github.io>

首页是白底黑字，深色系统下是黑底白字：名字靠左，一句简介，页眉角落里的深浅开关、语言下拉菜单和三个栏目名称，以及很淡的彩色全幅照片。点过深浅开关之后，选定的白天或黑夜会记住，不再跟随系统。照片是 NOAA 的公有领域作品，在首页缓缓交替。简报和文字用同一张海面，停在离开首页时的那一张；直接打开这些页面时，随机停在其中一张。页内的首页、栏目和关于链接与首页一样放在页眉，紧挨深浅开关和语言菜单。页面上没有仓库或 Git 链接。

## 站点文件

GitHub Pages 用 Jekyll 从 `master` 根目录发布。首页仍是手写的 `index.html`。简报和文字的正文是 Markdown。

| 文件 | 作用 |
| --- | --- |
| `index.html` | 首页。开头那对空的 front matter 只是为了让 Jekyll 处理 `{% include %}`，好让页眉只有一份 |
| `about.md` | 关于页。一篇里并排三种语言，说这个站为什么这么简单；没有日期，也不开评论 |
| `styles.css` | 样式。颜色全在 `:root` 的变量里，深浅各一套；照片的压暗程度也是变量 |
| `_includes/theme-head.html` | 在 `<head>` 里先把深浅主题定下来，避免刷新时闪一下白 |
| `_includes/mast.html` | 页眉：栏目链接、深浅开关、语言菜单。首页的 front matter 写了 `homepage: true`，所以页眉里不出现「首页」 |
| `site.js` | 语言下拉菜单、背景照片、深浅开关、文章上锁、giscus 评论、栏目搜索和列表分页。语言选择保存在 `localStorage`（键名 `pw-lang`）。没有保存过的选择时，页面用英文。当前照片记在 `pw-frame`：只在首页轮换；首页载入或刷新会从下一张开始，从内页返回首页时也会先换到下一张，然后继续轮换；进入内页后固定显示离开首页时的照片，刷新内页或在不同的内页之间移动（例如从「简报」到「文字」）都不改变照片。上锁文章随机选中的问题记在 `sessionStorage`（键名 `pw-lock-question:路径`），解锁状态记在 `sessionStorage`（键名 `pw-unlocked:路径`），刷新同一标签页保持同一道题、不会再问。深浅选择记在 `localStorage`（键名 `pw-theme`），见下面「白天与黑夜」 |
| `icon.svg` | 浏览器标签上的字母标记 |
| `_includes/section-bar.html` | 简报、文字各自内部的「全部 / 搜索 / 归档」导航 |
| `briefings/search.md` `writings/search.md` `search.json` | 两个栏目各自的搜索入口和构建时生成的公共搜索索引 |
| `briefings/archive.md` `writings/archive.md` | 两个栏目各自的归档入口 |
| `404.html` | 同风格的找不到页面 |
| `scripts/generate_indexes.py` | 只用 Python 标准库为两个栏目生成各自的年、月归档页面 |
| `images/` | 六张彩色照片，公有领域 |
| `_briefings/` | 简报的 Markdown。每篇需有标题、日期、作者 Stanley、`kind`（`daily` 或 `weekly`） |
| `_writings/` | 文字的 Markdown。每篇需有标题和日期 |
| `_layouts/` `_includes/` `_config.yml` | Jekyll 的版式 |

三种语言的界面文案在 `site.js` 的 `copy` 里。正文保持写作时的语言，不随界面翻译。名字 Patrick Wong 三种语言都保留。

## 如何新增一篇

在 `_briefings/` 或 `_writings/` 放一个 `.md` 文件，开头写上 front matter，然后提交并推送到 `master`。文件名会成为网址的一段，例如 `_briefings/2026-11-27-note.md` 对应 `/briefings/2026-11-27-note/`。不需要在本地先生成 HTML。

简报示例：

```yaml
---
title: 标题
date: 2026-11-27
author: Stanley
kind: daily
dek: 一句提要，可省略
lang: zh-CN
---
```

## 置顶

在 front matter 里写 `pinned: true`，这篇就会排在简报或文字列表的最前面。置顶之间仍按日期从新到旧，其余篇目照常按日期从新到旧。标题旁会有一个不起眼的「Pinned / 置顶 / 置頂」字样。

```yaml
---
title: 标题
date: 2026-11-25
pinned: true
---
```

## 分页

简报和文字列表先按置顶、再按日期从新到旧排成一列。列表默认每页 10 篇，但不再预生成固定分页页面；`site.js` 在浏览器里控制显示范围。

翻页栏可以修改每页篇数并直接跳到指定页，状态写在网址查询参数里，例如 `/briefings/?per=5&page=2`。分享或刷新这个地址会保留页数和页码。每页篇数范围为 1 到该栏目总篇数。篇目不超过 10 篇时不显示翻页栏。关闭 JavaScript 时显示完整列表，不显示无法使用的分页控件。

## 按年和按月归档

每个栏目有自己的归档入口和年、月页面：

- `/briefings/archive/`、`/briefings/archive/2026/`、`/briefings/archive/2026/12/`
- `/writings/archive/`、`/writings/archive/2026/`、`/writings/archive/2026/12/`

归档顶部是横向导航条：第一行选年份，第二行选该年份的月份；当前年和当前月会标出，篇数显示在旁边。归档列表按日期从新到旧排列，不受置顶影响。

年、月页面由仓库里的 `scripts/generate_indexes.py` 生成。新增、删除文章或修改日期后，在提交前运行：

```bash
python scripts/generate_indexes.py
```

生成文件带有 `generated_by` 标记；脚本会更新仍需要的页面，并清理自己生成的旧全局归档和旧固定分页页面，不删除手写文件。生成结果需要一起提交。

## 搜索

搜索放在两个栏目内部，入口分别是 `/briefings/search/` 和 `/writings/search/`。默认只搜索当前栏目，也可以在「范围」里选另一个栏目或「全部栏目」。搜索匹配标题、提要、日期和正文；多个空格分隔的关键词须同时匹配，中文可直接整段搜索。

搜索地址保存在查询参数里，例如 `/briefings/search/?q=关键词`；切到全部栏目时会带 `scope=all`。`search.json` 由 Jekyll 在每次构建时生成，覆盖首页、关于页、简报和文字，不需要单独维护。上锁文章只索引标题、提要、日期和栏目，不把锁住的正文写进搜索索引。搜索在浏览器中完成，不使用外部搜索服务。

## 上一篇与下一篇

简报和文字各自按日期正序衔接。文章底部的「上一篇」指向较早的一篇，「下一篇」指向较晚的一篇；两个栏目不会互相串联。

## 404 页面

根目录的 `404.html` 使用同一页面布局、背景、主题和语言设置，并提供首页、简报、文字和关于入口。

## 关于页

`about.md` 一页里依次排英文、简体中文、香港繁体三节，各节自己带 `lang`，中间用一条细线隔开。正文不参与界面翻译，这是全站约定。页脚有一行小字写最后一次认真维护的日期，底部有一段 `Person` 的 JSON-LD。因为不开评论，front matter 里写了 `comments: false`；因为没有日期，版式不会渲染日期行。

## 白天与黑夜

没有选过的时候跟随系统，系统切换时页面实时跟着变。页眉那个小按钮点一下就锁定为相反的一套：浅色时显示月亮（点它去夜晚），深色时显示太阳（点它去白天）。选择记在 `localStorage` 的 `pw-theme`（`light` 或 `dark`）。想让它重新跟随系统，在控制台执行 `localStorage.removeItem("pw-theme")` 再刷新。

主题在 `<head>` 的内联脚本里就写进 `<html data-theme>`，所以深色下刷新不会先闪一帧白。颜色都在 `styles.css` 的 `:root` 变量里，深色只需要换一组变量；照片的遮罩颜色和透明度也是变量。`<meta name="theme-color">` 会跟着改，手机上地址栏颜色一致。关闭 JavaScript 时没有开关按钮，样式退回到只认 `prefers-color-scheme`。

giscus 的 iframe 不认站点的主题属性，所以评论加载时直接传当前深浅，切换时再用 `postMessage` 告诉它一次。

## 上锁（软门槛）

置顶和上锁互相独立。在 front matter 里写 `lock: true`，正文就会在答对问题前隐藏（标题、日期和作者仍然可见）：

```yaml
---
title: 标题
date: 2026-11-25
lock: true
---
```

上锁后，页面从两道题里随机显示一道，访客必须回答屏幕上显示的那道题：

1. 网站主人最爱的古罗马诗人是谁？（答案：Catullus）
2. 网站主人最爱的意大利语诗人是谁？（答案：Giacomo Leopardi）

两道题各带英文、简体中文、香港繁体三种文字，跟随站点语言切换，切换不刷新页面。答案只认拉丁字母，按「去掉首尾空白、忽略大小写」比较，不认中文写法（卡图卢斯、贾科莫等）。

同一标签页里每道题只随机选一次：选中的问题记在 `sessionStorage`（键名 `pw-lock-question:路径`），刷新或切换语言都保持同一道题；不同页面各自独立随机。解锁状态记在 `sessionStorage`（键名 `pw-unlocked:路径`），刷新同一标签页不会再问。`lock` 不写或为空表示不上锁。

这不是真正的安全：仓库里仍然有原文和答案；构建出来的 HTML 只是把正文用 `url_encode` 混淆，View Source 看不到可读正文，但拿到源码的人仍能还原。它只是一个挡住随手读者的软门槛。

## giscus 评论

评论只出现在单篇文章页，首页和列表页没有。上锁的文章解锁后才加载评论。`_config.yml` 里已填入 Discussions 分类 `Announcements` 及其 ID。评论语言跟随站点语言：en → en，zh-CN → zh-CN，zh-HK → zh-TW（giscus 没有 zh-HK）。

## 如何发布

GitHub Pages 从默认分支 `master` 的根目录（`/`）发布，并由 Jekyll 生成简报和文字页面。

1. 修改页面或新增 Markdown。
2. 如果增删了简报、文字或修改了日期，运行 `python scripts/generate_indexes.py`。
3. 把源文件和生成页面一起提交并推送到 `master`。
4. 站点会自动重新发布。通常几分钟后可以在 <https://orca121.github.io> 看到更新。

发布状态在仓库的 **Settings → Pages**。来源应为 **Deploy from a branch**，分支选 `master`，文件夹选 `/ (root)`。

## 本地预览

安装 Jekyll 3.9 后，在仓库根目录运行：

```bash
jekyll serve
```

然后打开 <http://127.0.0.1:4000>。
