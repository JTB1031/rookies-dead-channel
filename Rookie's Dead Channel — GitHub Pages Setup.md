# Rookie's Dead Channel — GitHub Pages Setup

Everything you need to turn the mockup into a live site. Follow in order; the last step is the only one that can't be undone.

---

## 1. Create the repo

1. Make a GitHub account if you don't have one.
2. New repository. Name it exactly `rookies-dead-channel` (or whatever you want — it doesn't have to match the blog name).
3. Set it to **Public**. GitHub Pages on a free account only serves from public repos.
4. Do **not** add a README or .gitignore from the GitHub template — you're bringing your own.

Your site URL will be:

```
https://<your-username>.github.io/rookies-dead-channel/
```

If you name the repo `<your-username>.github.io` instead, it serves at the root `https://<your-username>.github.io/` — shorter, but then the repo name is your username, which you said you didn't want on the site. **Use the project-page approach.** Your username appears in the URL either way, but not in the site content.

---

## 2. Build the folder on your machine

On your ParrotOS laptop, in a terminal:

```bash
mkdir -p ~/rookies-dead-channel/posts ~/rookies-dead-channel/assets
cd ~/rookies-dead-channel
touch .nojekyll
```

Then create the files below. I'm putting them in the right order to build, since later files reference earlier ones.

---

## 3. `assets/style.css`

This is the mockup's CSS with the mockup-only bits removed: no `.view`/`.active` rules, no `#boot` display toggling (boot.js handles that now), and a couple of additions for real navigation and the comments area.

```css
/* ============================================================
   ROOKIE'S DEAD CHANNEL — shared stylesheet
   Amber-on-black terminal aesthetic, readable serif body text
   ============================================================ */

:root{
  --bg:#0b0c0b;
  --bg-2:#101210;
  --ink:#e8e2d4;
  --ink-dim:#8d8778;
  --amber:#e0a33c;
  --amber-dim:#7a5a1e;
  --red:#b5342b;
  --rule:#242620;
  --mono:"SFMono-Regular",Consolas,"Liberation Mono",Menlo,monospace;
  --serif:Georgia,"Iowan Old Style","Times New Roman",serif;
}

*{box-sizing:border-box}
html,body{margin:0;padding:0}

body{
  background:var(--bg);
  color:var(--ink);
  font-family:var(--serif);
  line-height:1.65;
  -webkit-font-smoothing:antialiased;
  min-height:100vh;
}

/* scanlines */
body::before{
  content:"";
  position:fixed;inset:0;
  pointer-events:none;z-index:9999;
  background:repeating-linear-gradient(
    to bottom,
    rgba(255,255,255,0.028) 0px,
    rgba(255,255,255,0.028) 1px,
    transparent 1px,
    transparent 3px
  );
  mix-blend-mode:overlay;
  opacity:.7;
}

/* vignette */
body::after{
  content:"";
  position:fixed;inset:0;
  pointer-events:none;z-index:9998;
  background:radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.55) 100%);
}

/* ---------- boot screen ---------- */
#boot{
  position:fixed;inset:0;z-index:10000;
  background:#000;
  color:var(--amber);
  font-family:var(--mono);
  font-size:13px;
  padding:2.5rem;
  overflow:hidden;
  cursor:pointer;
}
#boot pre{margin:0 0 .35rem 0;white-space:pre-wrap;line-height:1.5}
#boot .b-dim{color:var(--amber-dim)}
#boot .b-red{color:var(--red)}
#boot .skip{position:absolute;bottom:1.5rem;right:2rem;color:var(--amber-dim);font-size:11px}
.blink::after{content:"_";animation:blink 1s steps(1) infinite}
@keyframes blink{0%,50%{opacity:1}50.01%,100%{opacity:0}}
#boot.done{display:none}

/* ---------- header ---------- */
header.site{
  border-bottom:1px solid var(--rule);
  background:linear-gradient(180deg,#000 0%, var(--bg-2) 100%);
  position:relative;
}
header.site::before{
  content:"";
  position:absolute;inset:0;
  background:repeating-linear-gradient(to bottom, rgba(255,255,255,.03) 0 1px, transparent 1px 2px);
  pointer-events:none;
}
.wrap{max-width:860px;margin:0 auto;padding:0 1.25rem}

.masthead{padding:2.5rem 0 1.5rem;position:relative}
.masthead h1{
  margin:0;
  font-family:var(--mono);
  font-size:clamp(1.5rem,5vw,2.5rem);
  letter-spacing:.14em;
  text-transform:uppercase;
  font-weight:700;
  color:var(--amber);
  line-height:1.1;
}
.masthead h1 .dead{color:var(--red)}
.masthead a{text-decoration:none}

.tagline{
  margin:.75rem 0 0;
  font-family:var(--mono);
  font-size:.72rem;
  letter-spacing:.05em;
  color:var(--ink-dim);
  max-width:38ch;
}
.tagline .warn{color:var(--red)}

/* ---------- nav ---------- */
nav.site-nav{
  border-top:1px solid var(--rule);
  border-bottom:1px solid var(--rule);
  background:#0e100e;
  position:sticky;top:0;z-index:50;
}
nav.site-nav ul{list-style:none;margin:0;padding:.65rem 0;display:flex;gap:.25rem;flex-wrap:wrap}
nav.site-nav a{
  font-family:var(--mono);
  font-size:.75rem;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:var(--ink-dim);
  text-decoration:none;
  padding:.35rem .6rem;
  border:1px solid transparent;
  transition:color .12s, border-color .12s, background .12s;
}
nav.site-nav a:hover,
nav.site-nav a:focus{
  color:var(--amber);
  border-color:var(--amber-dim);
  background:#161811;
  outline:none;
}
nav.site-nav a.active{color:var(--amber);border-color:var(--amber-dim)}

/* ---------- main ---------- */
main{max-width:860px;margin:0 auto;padding:2rem 1.25rem 4rem}

.section-label{
  font-family:var(--mono);
  font-size:.7rem;
  letter-spacing:.18em;
  text-transform:uppercase;
  color:var(--amber-dim);
  border-bottom:1px solid var(--rule);
  padding-bottom:.5rem;
  margin:0 0 1.5rem;
  display:flex;justify-content:space-between;align-items:baseline;
}
.section-label span{color:var(--ink-dim);letter-spacing:.05em;text-transform:none;font-size:.68rem}

/* ---------- post cards ---------- */
article.post-card{
  border:1px solid var(--rule);
  border-left:3px solid var(--amber-dim);
  background:var(--bg-2);
  padding:1.25rem 1.4rem;
  margin-bottom:1.25rem;
  transition:border-color .15s, background .15s;
}
article.post-card:hover{border-left-color:var(--amber);background:#121410}

.post-meta{
  font-family:var(--mono);
  font-size:.68rem;
  letter-spacing:.06em;
  color:var(--ink-dim);
  text-transform:uppercase;
  display:flex;gap:.75rem;flex-wrap:wrap;
  margin-bottom:.5rem;
}
.post-meta .tag{color:var(--amber-dim)}
.post-meta .tag::before{content:"["}
.post-meta .tag::after{content:"]"}

article.post-card h2{
  margin:.2rem 0 .5rem;
  font-size:1.35rem;
  line-height:1.25;
  font-weight:600;
}
article.post-card h2 a{
  color:var(--ink);
  text-decoration:none;
  border-bottom:1px solid transparent;
  transition:color .12s,border-color .12s;
}
article.post-card h2 a:hover{color:var(--amber);border-bottom-color:var(--amber-dim)}

.excerpt{margin:0 0 .9rem;color:var(--ink);opacity:.86;font-size:1rem}

.readmore{
  font-family:var(--mono);
  font-size:.72rem;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:var(--amber);
  text-decoration:none;
  border-bottom:1px solid var(--amber-dim);
}
.readmore:hover{border-bottom-color:var(--amber)}

/* ---------- single post ---------- */
.post-head{border-bottom:1px solid var(--rule);padding-bottom:1.25rem;margin-bottom:1.75rem}
.post-head h1{font-size:clamp(1.6rem,4.5vw,2.2rem);line-height:1.2;margin:.4rem 0 .8rem;font-weight:600}

.post-body{font-size:1.05rem}
.post-body p{margin:0 0 1.15rem}
.post-body h2{
  font-family:var(--mono);
  font-size:1rem;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:var(--amber);
  margin:2rem 0 .75rem;
  padding-bottom:.35rem;
  border-bottom:1px solid var(--rule);
}
.post-body blockquote{
  margin:1.25rem 0;
  padding:.5rem 0 .5rem 1.1rem;
  border-left:2px solid var(--red);
  color:var(--ink-dim);
  font-style:italic;
}
.post-body ul{margin:0 0 1.15rem;padding-left:1.25rem}
.post-body li{margin-bottom:.4rem}
.post-body a{color:var(--amber);text-decoration-color:var(--amber-dim)}

/* verdict box */
.verdict{
  border:1px solid var(--amber-dim);
  background:#141109;
  padding:1rem 1.25rem;
  margin:1.75rem 0;
  font-family:var(--mono);
  font-size:.82rem;
}
.verdict .label{
  color:var(--amber);
  letter-spacing:.12em;
  text-transform:uppercase;
  font-size:.68rem;
  display:block;
  margin-bottom:.4rem;
}
.verdict .score{font-size:1.1rem;color:var(--ink)}

/* ---------- comments ---------- */
.comments{margin-top:3rem;padding-top:1.5rem;border-top:1px solid var(--rule)}

/* ---------- about ---------- */
.about-box{border:1px solid var(--rule);background:var(--bg-2);padding:1.5rem 1.6rem}
.about-box p{font-size:1.02rem}
.about-box blockquote{
  border-left:2px solid var(--red);
  margin:1.2rem 0;
  padding-left:1.1rem;
  color:var(--ink-dim);
  font-style:italic;
}

/* ---------- footer ---------- */
footer.site{
  border-top:1px solid var(--rule);
  padding:2rem 1.25rem 3rem;
  font-family:var(--mono);
  font-size:.7rem;
  color:var(--ink-dim);
  letter-spacing:.04em;
}
footer.site .wrap{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
footer.site a{color:var(--amber-dim);text-decoration:none}
footer.site a:hover{color:var(--amber)}

/* ---------- mobile ---------- */
@media (max-width:640px){
  .masthead{padding:1.75rem 0 1rem}
  nav.site-nav ul{gap:.15rem}
  nav.site-nav a{font-size:.68rem;padding:.3rem .45rem}
  .post-body{font-size:1rem}
}

@media (prefers-reduced-motion:reduce){
  .blink::after{animation:none;content:"_"}
}
```

---

## 4. `assets/boot.js`

The boot screen markup lives in each page (a `<div id="boot">` right after `<body>`), but this script decides whether it shows and how it dismisses.

```javascript
/* Boot screen: plays on the first page you land on, then stays out of the way
   for the rest of the session. Uses sessionStorage so a reader isn't forced
   through the animation every time they click a link. */

(function(){
  var boot = document.getElementById('boot');
  if(!boot) return;

  var dismissed = false;

  function dismiss(){
    if(dismissed) return;
    dismissed = true;
    boot.classList.add('done');
    try { sessionStorage.setItem('rdc_booted','1'); } catch(e) {}
  }

  var seen = false;
  try { seen = sessionStorage.getItem('rdc_booted') === '1'; } catch(e) {}

  if(seen){
    boot.classList.add('done');
    return;
  }

  var timer = setTimeout(dismiss, 3600);
  boot.addEventListener('click', function(){ clearTimeout(timer); dismiss(); });
  boot.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' ' || e.key === 'Escape'){
      clearTimeout(timer);
      dismiss();
    }
  });
})();
```

---

## 5. `index.html`

Homepage. Note the `../`-free relative paths — this file sits at the repo root, so assets are `assets/style.css`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rookie's Dead Channel</title>
<meta name="description" content="Horror movies and video games, reviewed by someone who isn't paid to have an opinion.">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>

<div id="boot" tabindex="0" role="button" aria-label="Skip boot sequence">
<pre class="b-dim">────────────────────────────────────────────</pre>
<pre class="b-dim">  DEADCHANNEL NODE  //  UNLISTED  //  v0.4.1</pre>
<pre class="b-dim">────────────────────────────────────────────</pre>
<pre> </pre>
<pre class="b-dim">> mounting /dev/signal .................. [ OK ]</pre>
<pre class="b-dim">> recovering transmission log ........... [ OK ]</pre>
<pre class="b-dim">> verifying nobody is watching .......... [ <span class="b-red">WARN</span> ]</pre>
<pre class="b-dim">> loading archive of things that scare me [ OK ]</pre>
<pre> </pre>
<pre>  <span class="b-red">!  SIGNAL IS NOT SAFE  !</span></pre>
<pre> </pre>
<pre class="blink">establishing connection</pre>
<pre class="skip">click anywhere to skip</pre>
</div>

<header class="site">
  <div class="wrap masthead">
    <h1><a href="index.html">Rookie's <span class="dead">Dead</span> Channel</a></h1>
    <p class="tagline">
      movies. games. things that shouldn't be playing at this hour.
      <span class="warn">you shouldn't be reading this.</span>
    </p>
  </div>
</header>

<nav class="site-nav" aria-label="Main">
  <div class="wrap">
    <ul>
      <li><a href="index.html" class="active">Transmissions</a></li>
      <li><a href="archive.html">Archive</a></li>
      <li><a href="about.html">About</a></li>
    </ul>
  </div>
</nav>

<main>
  <h2 class="section-label">Latest Transmissions <span>most recent first</span></h2>

  <article class="post-card">
    <div class="post-meta">
      <span>2026.12.27</span>
      <span class="tag">games</span>
      <span class="tag">first post</span>
    </div>
    <h2><a href="posts/outlast.html">I finally played Outlast and I think my neighbors heard me</a></h2>
    <p class="excerpt">
      No weapons, no way to fight back, just a camcorder and the growing suspicion that
      I should have turned the lights on. Twelve years late to this party and it still
      worked on me.
    </p>
    <a class="readmore" href="posts/outlast.html">read the transmission →</a>
  </article>

</main>

<footer class="site">
  <div class="wrap">
    <span>Rookie's Dead Channel — all words are mine, all opinions are unpaid</span>
    <span><a href="about.html">about</a> · <a href="https://giscus.app" target="_blank" rel="noopener">comments via giscus</a></span>
  </div>
</footer>

<script src="assets/boot.js"></script>
</body>
</html>
```

**To add a new post**, copy the `<article class="post-card">` block, change the date/tags/title/excerpt/link, and paste it above the previous one. Yes, this is manual. That's the cost of a static site — and honestly for a blog that posts a few times a month, manual is fine and you never worry about a plugin breaking.

---

## 6. `posts/outlast.html`

Same structure, one level deeper, so all paths are `../`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>I finally played Outlast — Rookie's Dead Channel</title>
<meta name="description" content="Twelve years late to Outlast and it still works. No weapons, no way to fight back, and a camcorder with a battery problem.">
<link rel="stylesheet" href="../assets/style.css">
</head>
<body>

<div id="boot" tabindex="0" role="button" aria-label="Skip boot sequence">
<pre class="b-dim">────────────────────────────────────────────</pre>
<pre class="b-dim">  DEADCHANNEL NODE  //  UNLISTED  //  v0.4.1</pre>
<pre class="b-dim">────────────────────────────────────────────</pre>
<pre> </pre>
<pre class="b-dim">> mounting /dev/signal .................. [ OK ]</pre>
<pre class="b-dim">> recovering transmission log ........... [ OK ]</pre>
<pre class="b-dim">> verifying nobody is watching .......... [ <span class="b-red">WARN</span> ]</pre>
<pre class="b-dim">> loading archive of things that scare me [ OK ]</pre>
<pre> </pre>
<pre>  <span class="b-red">!  SIGNAL IS NOT SAFE  !</span></pre>
<pre> </pre>
<pre class="blink">establishing connection</pre>
<pre class="skip">click anywhere to skip</pre>
</div>

<header class="site">
  <div class="wrap masthead">
    <h1><a href="../index.html">Rookie's <span class="dead">Dead</span> Channel</a></h1>
    <p class="tagline">
      movies. games. things that shouldn't be playing at this hour.
      <span class="warn">you shouldn't be reading this.</span>
    </p>
  </div>
</header>

<nav class="site-nav" aria-label="Main">
  <div class="wrap">
    <ul>
      <li><a href="../index.html">Transmissions</a></li>
      <li><a href="../archive.html">Archive</a></li>
      <li><a href="../about.html">About</a></li>
    </ul>
  </div>
</nav>

<main>
  <div class="post-head">
    <div class="post-meta">
      <span>2026.12.27</span>
      <span class="tag">games</span>
      <span class="tag">first post</span>
    </div>
    <h1>I finally played Outlast and I think my neighbors heard me</h1>
  </div>

  <div class="post-body">
    <p>
      I'm twelve years late to this and I don't care. Outlast came out in 2013, I've
      known about it since roughly then, and I only just finished it. Part of that
      was the usual thing where a game sits in the backlog until the worst possible
      moment. Part of it was that I knew what the game does and I wasn't ready.
    </p>

    <p>
      If you've been living under a rock: you're a journalist in an abandoned asylum,
      you have a camcorder, and you cannot fight. That's it. That's the whole design.
      Everything the game does well comes from that one decision — no weapons, no
      dodge that feels good, no way to fix a mistake except by not making it.
    </p>

    <h2>What actually got me</h2>

    <p>
      Not the jump scares. Those landed, sure, but I've been conditioned to expect a
      face lunging out of a dark hallway and honestly most of them were telegraphed.
      What got me was the errands. The game is structured as a list of terrible
      chores — find the key, find the fuse, go back to the room you just left —
      and every single one of those chores requires walking somewhere you
      already know is a bad idea.
    </p>

    <p>
      That's the trick. It's not that the monster is scary, it's that the game makes
      you the one who keeps choosing to go back. I caught myself negotiating out loud
      with an empty room. "Okay. Okay. I'll just go look in the basement."
    </p>

    <blockquote>
      A horror game that lets you fight is a game where you can win. A horror game
      that doesn't is a game where you can only survive, and the difference in
      your chest is enormous.
    </blockquote>

    <h2>Where it loses me</h2>

    <p>
      The battery mechanic. Camcorder night-vision drains batteries, batteries are
      scattered around, and the game does this thing where it wants you to feel
      helpless but also hands you a consumable that fixes the specific thing you're
      helpless about. It's not a dealbreaker. It just meant that some of my scariest
      moments were instantly answered with a little icon going back to green, which
      is a weird thing for a horror game to do.
    </p>

    <p>
      Also, and this is purely a me problem, the sheer number of locked doors in one
      building started to feel less like tension and more like admin. There are
      only so many times I can try a handle and get a click before I start
      thinking about my evening instead of the asylum.
    </p>

    <h2>Verdict</h2>

    <p>
      It works. Twelve years on, it still works. It's ugly in places, the pacing
      sags in the middle, and I spent the last third playing with the volume down,
      which is fine because the last third is mostly running. But the core idea —
      that the scariest thing you can be given is something to do and no way to do
      it well — is the reason the game is still being talked about.
    </p>

    <div class="verdict">
      <span class="label">Rookie's take</span>
      <span class="score">Worth your night. Play it with the lights off and maybe don't tell your neighbors.</span>
    </div>
  </div>

  <section class="comments">
    <h2 class="section-label">Transmissions Received <span>comments</span></h2>

    <!-- GISCUS: replace the data-repo and data-repo-id values after step 8 -->
    <script src="https://giscus.app/client.js"
            data-repo="YOUR-USERNAME/rookies-dead-channel"
            data-repo-id="REPLACE-ME"
            data-category="Comments"
            data-category-id="REPLACE-ME"
            data-mapping="pathname"
            data-strict="1"
            data-reactions-enabled="1"
            data-emit-metadata="0"
            data-input-position="top"
            data-theme="dark_dimmed"
            data-lang="en"
            data-loading="lazy"
            crossorigin="anonymous"
            async>
    </script>

    <noscript>
      <p style="font-family:var(--mono);font-size:.75rem;color:var(--ink-dim)">
        Comments need JavaScript. (Sorry.)
      </p>
    </noscript>
  </section>
</main>

<footer class="site">
  <div class="wrap">
    <span>Rookie's Dead Channel — all words are mine, all opinions are unpaid</span>
    <span><a href="../about.html">about</a> · <a href="https://giscus.app" target="_blank" rel="noopener">comments via giscus</a></span>
  </div>
</footer>

<script src="../assets/boot.js"></script>
</body>
</html>
```

---

## 7. `about.html` and `archive.html`

Same skeleton as `index.html` — copy it and swap the `<main>` contents.

**about.html** main block:

```html
<main>
  <h2 class="section-label">About <span>who is writing this</span></h2>
  <div class="about-box">
    <p>I'm Rookie. That's the only name you're getting.</p>
    <p>
      I'm not a critic. Nobody pays me to have an opinion about horror, and nobody
      asked me to start a blog. I just like movies and games that make a person
      uncomfortable in a controlled way, and I got tired of writing long paragraphs
      about them in group chats.
    </p>
    <p>
      So this is a channel. It's mostly me working through things: what scared me,
      what didn't, what I thought was silly, what I'll be thinking about at 3am
      anyway. If a movie is bad I'll say it's bad. If it's good and I couldn't
      explain why, I'll say that too.
    </p>
    <p>
      Expect movies, expect games, expect the occasional digression about old
      hardware, bad lighting, and the exact feeling of a hallway you can save at
      but can't fight in.
    </p>
    <blockquote>
      I'm not trying to be the last word on anything. I'm trying to be the first
      one that tells you what it actually felt like.
    </blockquote>
  </div>
</main>
```

**archive.html** main block — starts as a manual list, which is correct for the first dozen posts:

```html
<main>
  <h2 class="section-label">Archive <span>everything, by date</span></h2>
  <div class="about-box">
    <ol style="font-family:var(--mono);font-size:.85rem;line-height:2;padding-left:1.2rem;color:var(--ink)">
      <li>2026.12.27 — <a href="posts/outlast.html" style="color:var(--amber)">I finally played Outlast and I think my neighbors heard me</a></li>
    </ol>
  </div>
</main>
```

---

## 8. Set up Giscus (comments)

Takes about five minutes and needs nothing from your machine.

1. Push your repo to GitHub first (step 9), so the repo exists on GitHub.
2. Go to **https://giscus.app** and scroll to **Configuration**.
3. In the repo field, type `your-username/rookies-dead-channel`. It will validate.
4. **Page ↔ Discussions mapping**: choose **pathname**. This means each post's URL path is its comment thread key.
5. **Discussion category**: you need one. On your repo, go to Settings → Features → Discussions → enable it. Then create a category named **Comments** (type: Announcements or Open — *not* Announcements if you want readers to post; use **Open** or a custom category).
6. The site generates a `<script>` tag with your real `data-repo-id` and `data-category-id`. Copy those two values.
7. Paste them over `REPLACE-ME` in `posts/outlast.html`.
8. Leave `data-theme="dark_dimmed"` — it's the closest built-in giscus theme to your amber-on-black. If you want to match your colors exactly, you can host a custom CSS file and use `data-theme="https://your-site.com/assets/giscus-theme.css"`, but that's a polish task for later.

**Important caveat**: giscus needs a public repo with Discussions enabled *and* the giscus app installed on the repo. At giscus.app you'll be prompted to authorize the Giscus app — do that, or comments won't load.

---

## 9. Push to GitHub

From `~/rookies-dead-channel`:

```bash
git init
git add .
git commit -m "Initial commit: Rookie's Dead Channel"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rookies-dead-channel.git
git push -u origin main
```

You'll need a GitHub PAT (classic) with `repo` scope, or an SSH key set up.

---

## 10. Turn on Pages

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main`, folder `/ (root)`
4. Save. Wait ~1–2 minutes.

Site goes live at:

```
https://YOUR-USERNAME.github.io/rookies-dead-channel/
```

Because the repo is a *project* page, the site lives under a subpath — which is why your internal links are relative (`assets/style.css`, `posts/outlast.html`) and not absolute (`/assets/style.css`). **Do not add a leading slash to those paths**, or everything breaks. That's the single most common way people break a project-page deploy.

---

## 11. After it's live

- **Test the boot screen.** Open the site, click through a few pages. Boot should play once and then stop for that tab.
- **Test a comment.** Post on the Outlast page from your own GitHub account. If it doesn't appear, check that Discussions is enabled and the giscus app is authorized.
- **Check mobile.** Boot screen padding is tight on small phones; if the ASCII lines wrap badly, drop the font-size in `#boot` to `11px` inside a media query.

### When you want a new post

```bash
cd ~/rookies-dead-channel
cp posts/outlast.html posts/next-review.html
```

Edit the title, meta, date, tags, and body. Then add a card to `index.html` above the existing one, and add the line to `archive.html`. Commit and push. GitHub Pages rebuilds automatically in about a minute.

### Custom domain, later

When you're ready to pay for `rookiesdeadchannel.com`:
1. Buy it, point DNS at GitHub with an `A` record to `185.199.108.153` (and the three other GitHub Pages IPs) plus a `CNAME` for `www`.
2. Add a file called `CNAME` at the repo root containing just your domain.
3. Repo Settings → Pages → Custom domain. Check **Enforce HTTPS**.

That kills the `username.github.io` URL from every link, so do it before the blog has an audience.
