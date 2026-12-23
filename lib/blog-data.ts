export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  image: string;
  // Optional: CSS object-position for the hero image crop (e.g. "center 25%").
  // Defaults to "center" when omitted.
  imagePosition?: string;
  readTime: string;
  date: string;
  publishDate: string;
  // Optional: ISO date string for when the post's content was last
  // substantively updated. Falls back to publishDate when omitted.
  updatedDate?: string;
  author: string;
  featured?: boolean;
  content: string;
  // Optional: when present, the post's [slug]/page.tsx emits FAQPage JSON-LD
  // (in addition to the standard Article JSON-LD) for rich-result eligibility.
  // Only add this for posts with a genuine "Frequently Asked Questions"
  // section in `content` — keep the two in sync.
  faqs?: { question: string; answer: string }[];
  // Optional: a named clinical reviewer for posts covering specialist topics
  // (e.g. addiction) beyond the author's own scope of practice.
  reviewedBy?: {
    name: string;
    title: string;
    // Optional: link the reviewer's name to their /team entry.
    href?: string;
    // Optional: Arabic verb for "reviewed by" — defaults to the masculine
    // "راجعه" in AuthorBox. Set to "راجعته" for a female reviewer.
    verbAr?: string;
  };
  // Optional: source citations shown in a "References" section. Leave
  // empty until sources are added post by post.
  references?: { title: string; url: string; publisher?: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "first-therapy-session-what-to-expect",
    title: "What to Expect in Your First Therapy Session",
    metaTitle:
      "Your First Therapy Session: What to Expect | Sama Wellness",
    metaDescription:
      "Wondering what happens in your first therapy session? Here's what to expect and how it sets the direction for your journey.",
    excerpt:
      "Your first session is the foundation of your therapeutic journey. Here's what actually happens — and why it's simpler and more reassuring than you think.",
    category: "Therapy Insights",
    image: "/BLOG/images/first-session.jpg",
    readTime: "5 min read",
    date: "September 2026",
    publishDate: "2026-09-01",
    author: "Counselor Sama",
    featured: true,
    content: `Booking your first therapy session can feel like stepping into the unknown. Will you be asked to relive painful memories right away? Will you be judged? Will you even know what to say?

The truth is simpler — and more reassuring — than most people expect. A first session isn't a test. It's the foundation the rest of your therapeutic journey is built on, and there's a clear structure behind what makes it successful.

## Why the First Session Matters So Much

In graduate psychology programs, therapists-in-training spend an entire term — sometimes a full year — learning how to conduct just the first 50 minutes of a client's therapeutic journey correctly. That's not an exaggeration. The first session shapes everything that follows: whether the client feels safe enough to return, and whether the therapeutic relationship starts on solid ground.

At Sama Wellness Therapy, we treat the first session as seriously as that training suggests it deserves to be treated.

## What a Successful First Session Actually Includes

There are two things that need to happen in your first session for it to genuinely set you up for progress.

**1. Your therapist asks about what brought you here.**
This sounds obvious, but it's the starting point every good first session needs — a clear, unhurried conversation about your core concern. What's been happening. What prompted you to reach out now, specifically. This isn't small talk before the "real" therapy starts; it *is* the real therapy starting.

**2. Your therapist asks what you want to get out of the process.**
This is the part that's often missed — and it's the one that matters most. A good first session doesn't end with just a general sense that you talked about your problems. It ends with **2–3 clear goals** you and your therapist agree on together — specific things you're working toward across the sessions ahead.

Without that second step, even a warm, well-intentioned first session can leave you without real direction. You should walk out knowing not just that you're going back, but *why* — with a rough sense of the path from where you are now to where you want to be.

## What This Means for You

If you're considering therapy for the first time, here's what a first session at Sama Wellness Therapy will actually feel like:

- A conversation, not an interrogation — you set the pace
- No pressure to have the "right" words or a perfectly organized story
- A therapist genuinely listening for both your concern *and* your goals
- A clear sense, by the end, of what you're working on and why

This structure applies whether you're coming in for individual therapy, couples therapy, or any other concern — the first session's job is always the same: understand where you are, and agree on where you're headed.

## Serving New Giza & Sheikh Zayed

Sama Wellness Therapy is based in New Giza Meditown, offering individual and couples therapy to clients across New Giza, Sheikh Zayed, and the wider West Cairo area. Our team includes therapists trained in Gottman Method couples therapy, CBT, DBT, and trauma-focused care — matched to what you specifically need, starting from that very first conversation.

If you've been wondering whether it's the right time to start, the honest answer is: you don't need a crisis to justify booking a first session. You just need the willingness to have one honest conversation about where you are.`,
  },
  {
    slug: "contempt-predicts-relationship-breakdown-gottman",
    title:
      "Contempt: The #1 Predictor of Relationship Breakdown",
    metaTitle:
      "Contempt: The #1 Predictor of Divorce | Sama Wellness",
    metaDescription:
      "Contempt — not conflict — is the strongest predictor of relationship breakdown, according to Gottman research. Learn how couples therapy can help.",
    excerpt:
      "It's not conflict that destroys relationships — it's contempt. Gottman's research reveals the silent killer of connection and what to do about it.",
    category: "Relationships",
    image: "/BLOG/images/relationship-breakdown.jpg",
    readTime: "4 min read",
    date: "September 2026",
    publishDate: "2026-09-02",
    author: "Counselor Sama",
    featured: true,
    content: `Most people assume relationships fail because of conflict — too many arguments, too many unresolved issues. The research says otherwise. According to Dr. John Gottman's decades of relationship research, the single strongest predictor that a relationship or marriage will fail isn't conflict at all. It's **contempt**.

## What Contempt Actually Looks Like

Contempt is different from anger or frustration. It's a sense of superiority over your partner — sarcasm, eye-rolling, mockery, or a tone that communicates disrespect rather than disagreement. Gottman's research identified contempt as one of what he calls the "Four Horsemen" of relationship breakdown, and of the four, it's the one most strongly linked to divorce.

## Why Contempt Is So Damaging

Healthy relationships are built on **adoration and admiration** — a genuine sense that you're impressed by, and grateful for, your partner. We choose the people we're close to because something in them feels special to us, and part of what makes a relationship feel secure is knowing we were chosen back the same way.

Contempt directly attacks that foundation. When disrespect enters a relationship, it creates a confusing, destabilizing question: *how can I be someone special in this relationship, while also being looked down on by the very person who chose me?* That contradiction undermines a person's sense of safety and belonging within the relationship — often more than any single argument could.

Contempt often travels alongside unprocessed anger on one or both sides of a disagreement — if that's part of your pattern too, <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/what-anger-is-telling-you">understanding what your anger is really telling you</a> can be a useful next step.

## Why This Matters for Couples Therapy

Understanding contempt as a specific, identifiable pattern — rather than just "we argue a lot" — changes how a relationship can be repaired. In couples therapy, the goal isn't simply reducing conflict. It's identifying whether contempt has taken root, understanding where it came from, and rebuilding the respect and admiration that relationships depend on to feel secure.

This is exactly the kind of pattern-recognition that **<a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/gottman-method-couples-therapy-explained">Gottman Method couples therapy</a>** is built around. Rather than treating every disagreement as its own isolated problem, Gottman-trained therapists look for the underlying relational patterns — contempt, criticism, defensiveness, and stonewalling — that predict where a relationship is heading, and work directly on repairing those patterns rather than just managing individual conflicts as they arise.

## If This Sounds Familiar

If you've noticed contempt creeping into your relationship — sarcasm that's replaced real conversation, a tone of disrespect that wasn't always there — that's not a sign the relationship is beyond repair. It's a sign worth paying attention to, and one of the most treatable patterns in couples therapy when addressed directly.

## Gottman Method Couples Therapy in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, our founder Sama Eissa is a Gottman-trained couples therapist, working with couples across New Giza, Sheikh Zayed, and the wider Cairo area. <a style="color:var(--color-burgundy);text-decoration:underline;" href="/services">Couples therapy at Sama</a> isn't about assigning blame for who said what — it's about understanding the patterns that repeat between you, and building the tools to break them.`,
  },
  {
    slug: "common-misconceptions-about-therapy-egypt",
    title: "Common Misconceptions About Therapy in Egypt",
    metaTitle:
      "Common Misconceptions About Therapy in Egypt | Sama Wellness",
    metaDescription:
      "Think therapy means someone else decides what's right for you? Here are the most common misconceptions about therapy in Egypt — and what it actually is.",
    excerpt:
      "Therapy doesn't mean handing your decisions to someone else. Let's address the myths that keep people from getting help.",
    category: "Therapy Insights",
    image: "/BLOG/images/therapy-misconceptions.jpg",
    readTime: "5 min read",
    date: "September 2026",
    publishDate: "2026-09-03",
    author: "Counselor Sama",
    content: `One of the most common misconceptions about therapy — especially in Egypt, where the idea is still relatively new for many families — is that going to therapy means handing your decisions over to someone else. That a therapist will tell you what's right, what's wrong, or what to do next.

That's not what therapy is. And understanding why matters, because this single misunderstanding stops a lot of people from ever booking a first session.

## Why This Misconception Persists

It's an understandable assumption. In many other areas of life — medicine, law, religious guidance — we do go to an expert for a clear answer. So it's natural to assume therapy works the same way: you bring a problem, the therapist hands you a solution.

But every person has their own independent personality, values, feelings, and a unique way of being in the world. How could anyone else — however qualified — hand you a ready-made answer for how *you* specifically should live, decide, or feel?

## What Therapy Actually Does

Therapy isn't about being told what to do. It's about learning **how to think** — building the insight and understanding to reach your own answers, from your own internal compass, rather than someone else's.

A good therapist helps you:
- Identify new needs and priorities you may not have had language for before
- Recognize what's genuinely right for you, distinct from what you've been told is right
- Build the self-trust to act on your own judgment, rather than looking outward for validation

The therapist's role is to help you access your own insight — not to speak for you.

## Other Common Misconceptions Worth Addressing

**"Therapy is only for people in crisis."**
You don't need to hit rock bottom to benefit from therapy. It's just as valuable for building self-understanding, improving relationships, and developing self-confidence — long before a crisis ever arrives. This misconception is especially common among men, many of whom wait years longer than they need to before reaching out — see <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/therapy-for-men-egypt">why asking for help isn't weakness</a>.

**"Going to therapy means something is wrong with me."**
Often, it's the opposite. Recognizing that you want to understand yourself better, break a repeating pattern, or handle a life transition with more support isn't a sign of weakness — it's a sign of self-awareness.

**"Talking to a friend is basically the same thing."**
Friendships are valuable, but they're rarely fully objective — they carry shared history, mutual bias, and social stakes that therapy doesn't. A therapist's role is also confidential and centered entirely on you, in a way friendships, by their nature, usually aren't.

## Therapy in Egypt, Without the Stigma

At Sama Wellness Therapy, we work with clients across New Giza and Sheikh Zayed who are navigating exactly these hesitations — often for the first time in their families. Therapy here is bilingual, private, and built around genuinely understanding what you need, not prescribing a one-size-fits-all answer.`,
  },
  {
    slug: "couples-therapy-not-just-for-crisis",
    title:
      "Why Couples Therapy Isn't Just for Relationships in Crisis",
    metaTitle:
      "Couples Therapy Isn't Just for Crisis | Sama Wellness",
    metaDescription:
      "Think couples therapy is only for relationships about to end? Learn why relationships need ongoing maintenance — not just crisis intervention.",
    excerpt:
      "Relationships are built continuously, not found complete. Ongoing maintenance prevents deeper damage than crisis intervention alone.",
    category: "Relationships",
    image: "/BLOG/images/couples-therapy.jpg",
    readTime: "4 min read",
    date: "August 2026",
    publishDate: "2026-08-15",
    author: "Counselor Sama",
    content: `Couples therapy is often thought of as a last resort — something you turn to only when a relationship is already falling apart, right before separation or divorce becomes the alternative. But that framing misses something important: relationships aren't things you find already complete. They're things you build, continuously.

## The Flower Analogy

Imagine someone gives their partner flowers, and the partner reacts with real joy — genuinely touched by the gesture. Then, nothing follows. No more effort, no repetition of the thing that created that moment of connection in the first place. It wasn't really the flowers that mattered — it was the effort behind them.

The same principle applies to relationships generally. We put in real effort at the beginning — courting, noticing, prioritizing — and then, once things feel stable, that effort often quietly stops. That's the opposite of the idea that **relationships are built, not found**. A relationship isn't a finished object you discover already perfect. It's something actively constructed, maintained, and developed over time.

## Why "Waiting for a Crisis" Doesn't Serve Relationships Well

If couples therapy is only considered once a relationship is in serious trouble, that means the relationship has typically been operating without any real maintenance for a long time before help is finally sought — which makes repair harder than it needed to be.

Couples therapy works best as exactly that: **maintenance**. Not a last resort before divorce, but a tool for:
- Strengthening the emotional connection between partners
- Deepening understanding of each other's needs, before resentment builds
- Addressing small patterns before they calcify into larger ones
- Keeping a relationship actively growing, rather than passively coasting

## What This Looks Like in Practice

Couples who come to therapy proactively — not in the middle of a crisis — often find the sessions genuinely different in tone. Instead of urgent repair work, sessions can focus on deepening connection, understanding each partner's attachment patterns, and building tools that keep the relationship strong well before any serious rupture occurs.

This is especially true with **Gottman Method couples therapy**, which is built around ongoing relationship health — not just crisis intervention. The framework gives couples concrete tools for maintaining connection, admiration, and respect as an ongoing practice, not a one-time fix.

## Couples Therapy in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, couples come to us at every stage — some in real distress, but many simply wanting to strengthen a relationship that's already good, or navigate a life transition together with more intention. Both are valid, valuable reasons to book a session.`,
  },
  {
    slug: "why-people-stay-with-narcissistic-partners",
    title:
      "Why Do People Stay in Relationships With Narcissistic Partners?",
    metaTitle:
      "Why People Stay With Narcissistic Partners | Sama Wellness",
    metaDescription:
      "Why do people stay with narcissistic partners? Breaking the pattern starts with recognizing why it feels familiar. Individual therapy in New Giza.",
    excerpt:
      "People stay because familiar relational patterns from childhood feel natural, even when harmful. Understanding this is the first step to breaking free.",
    category: "Relationships",
    image: "/BLOG/images/narcissist-patterns.jpg",
    readTime: "4 min read",
    date: "August 2026",
    publishDate: "2026-08-16",
    author: "Counselor Sama",
    content: `From the outside, it can be hard to understand why someone stays in a relationship that's clearly causing them harm. Friends and family often see the damage clearly — but the person inside the relationship frequently doesn't experience it the same way observers do. Understanding why requires looking past the relationship itself, to what makes it feel familiar in the first place.

## Familiarity, Not Logic, Drives the Decision to Stay

The reason someone might remain in a relationship with a narcissistic partner often isn't about logic, self-worth, or even love in the way we typically think about it. It's about **familiarity** — the relational dynamic echoes something the person already knows, often from their relationship with a parent, or from earlier life experiences that shaped what "normal" relational patterns feel like.

The brain has a tendency to interpret the familiar as comfortable — even when it isn't healthy. If a particular relational dynamic (being dismissed, having to manage someone else's moods, feeling responsible for someone else's approval) was present early in life, a relationship that recreates that same dynamic can feel oddly natural, even magnetic, regardless of how much harm it's actually causing.

## Why This Insight Matters

This reframing matters because it shifts the question from "why can't they just leave" to something more useful: **understanding why we're drawn to particular relational patterns in the first place is the first real step toward breaking them.**

Recognizing that a pattern is familiar — rather than assuming it's simply love, loyalty, or hope that things will change — opens the door to actually examining it. Breaking patterns rooted in childhood experience, ones that have shaped a person's life without their full awareness, is difficult work. But it's also work that therapy is specifically built to support.

## What This Looks Like in Therapy

Therapy addressing this pattern typically involves:
- Identifying where the familiar dynamic first took shape — often, though not always, in early family relationships
- Understanding the difference between what feels comfortable and what is actually healthy
- Building new relational patterns gradually, with support, rather than expecting an instant shift
- Working through the grief or difficulty of letting go of what's familiar, even when it isn't good for you

In many ways, it's about awareness. Once you become aware of your patterns, that awareness itself opens the gate to real change. Therapy helps you get there — much like a light bulb switching on in a dark room, suddenly casting light on a problem that was always there, just unseen.

## Support in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, our therapists work with individuals navigating exactly these patterns — whether currently in a difficult relationship, processing one that's ended, or wanting to understand why certain relational dynamics keep repeating.`,
  },
  {
    slug: "talking-about-family-in-therapy",
    title: "Is It Wrong to Talk About Your Family in Therapy?",
    metaTitle:
      "Talking About Your Family in Therapy | Sama Wellness",
    metaDescription:
      "Many clients feel guilty discussing family in therapy. Here's why that's not disloyalty — it's simply telling your story honestly.",
    excerpt:
      "It's not disloyal to discuss family struggles honestly in therapy. Parents are human with their own unresolved experiences they may have passed down.",
    category: "Therapy Insights",
    image: "/BLOG/images/family-therapy.jpg",
    readTime: "4 min read",
    date: "August 2026",
    publishDate: "2026-08-17",
    author: "Counselor Sama",
    content: `Many clients feel a real sense of guilt or discomfort when a conversation in therapy turns to their family — particularly when it involves describing something a parent did that caused pain. It can feel disloyal, even wrong, to speak about the people who raised you in anything but a positive light.

The honest answer is: it isn't wrong. And understanding why can make that part of the process feel far less fraught.

## The Halo Effect

We often see our parents through something psychologists call the **halo effect** — the same tendency that surrounds religious or deeply respected figures with an aura that places them above ordinary human standards. Parents can occupy a similar space in our minds: elevated, above scrutiny, protected from the kind of honest evaluation we'd apply to anyone else.

But strip away that halo, and what's left is simple: parents are people. People make mistakes. People carry unresolved experiences of their own — sometimes ones they were never able to fully address — and those experiences can, without any intention to harm, pass down to their children.

## Why This Reframing Matters

When you talk about your family in therapy, you're not passing judgment on them. **You're explaining your own history.**

Childhood experiences and our relationships with our parents shape our personalities, our emotional patterns, and how we approach relationships as adults, in ways that run deep. Understanding that history isn't an act of blame — it's a necessary part of understanding yourself. Once that history is understood, it becomes possible to recognize why we behave the way we do, and to start making more conscious choices going forward, rather than repeating inherited patterns without realizing it.

This extends to learned patterns around conflict, too — if <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/what-anger-is-telling-you">anger was handled a certain way</a> in your home growing up, it's worth understanding how that pattern still shows up for you today.

## What Therapy Actually Asks of You Here

Therapy is a judgment-free space. The goal was never to make you love your parents less, or to make you resent them more. The goal is to help you **understand** them — to understand their impact on you, and to accept that they, too, are human, with their own limitations.

This matters because the past shouldn't be the thing quietly controlling your present. Talking honestly about your family, in a private and supportive space, isn't betrayal. It's simply telling your story truthfully — and you have every right to tell it honestly, without shame or guilt.

## Individual Therapy in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, we understand that family dynamics are often central to the work clients come in to do — and we hold that conversation with the care and confidentiality it deserves.`,
  },
  {
    slug: "psychology-of-people-pleasing",
    title:
      "The Psychology of People-Pleasing: When Kindness Becomes Self-Neglect",
    metaTitle:
      "The Psychology of People-Pleasing | Sama Wellness",
    metaDescription:
      "People-pleasing often gets mistaken for kindness — but it's frequently a sign of low self-esteem, not generosity. Learn what's really behind it.",
    excerpt:
      "People-pleasing is a pattern you can change, not a personality trait.",
    category: "Self-Care",
    image: "/BLOG/images/people-pleasing.jpg",
    readTime: "5 min read",
    date: "July 2026",
    publishDate: "2026-07-15",
    author: "Counselor Sama",
    content: `People-pleasing is often praised as a virtue — a sign of a kind, easygoing, considerate personality. But when the drive to avoid upsetting anyone becomes constant and automatic, it's usually not kindness at work. It's something else entirely.

## People-Pleasing Isn't a Personality Trait

Constantly avoiding conflict or discomfort for others isn't necessarily about being a nice person. When we feel a persistent need for everyone around us to like us, it often signals that we don't yet fully like — or trust — ourselves.

This is what psychologists refer to as **seeking external validation**: looking outward for a sense of worth or approval that we haven't yet built internally. It tends to show up specifically when internal validation — a stable, self-generated sense of self-worth — is missing or underdeveloped.

## Why This Distinction Matters

Calling people-pleasing a "personality trait" makes it feel fixed — something you simply are, and therefore can't really change. But understood as a form of low self-esteem, it becomes something entirely different: a pattern that can be actively worked on, rather than a permanent feature of who you are.

This reframe matters because it shifts the goal. Instead of trying to "become less nice" — which usually isn't what's actually needed, or wanted — the real work is building genuine self-esteem, so that liking and validating yourself no longer depends on outsourcing that approval to everyone around you.

## What This Looks Like Day to Day

People-pleasing patterns often show up as:
- Saying yes to things you don't actually want to do, to avoid disappointing someone
- Difficulty expressing disagreement, even on things that matter to you
- A disproportionate amount of anxiety around the possibility that someone might be upset with you
- Prioritizing others' comfort so consistently that your own needs go unspoken, or even unnoticed by you

None of this makes someone a bad or overly accommodating person by nature. It usually reflects a learned pattern — often one that developed for good reason at some point — that can be understood and gradually shifted.

## Working on This in Therapy

Therapy addressing people-pleasing typically focuses on building genuine self-esteem: learning to validate your own decisions, tolerate the discomfort of someone else's disappointment without collapsing into guilt, and gradually practicing honesty in situations where the instinct has always been to accommodate instead.

This is steady, incremental work — not a single realization, but a pattern built session by session, the same way the original pattern was built over time.

## Individual Therapy in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, our individual therapy sessions are built around exactly this kind of pattern work — helping clients understand not just what they're doing, but why, and how to build something more sustainable in its place.`,
  },
  {
    slug: "can-you-be-religious-and-go-to-therapy",
    title: "Can You Be Religious and Still Go to Therapy?",
    metaTitle:
      "Can You Be Religious and Go to Therapy? | Sama Wellness",
    metaDescription:
      "Does going to therapy mean your faith isn't strong enough? Here's why faith and therapy were never meant to compete — they ask different questions.",
    excerpt:
      "Faith and therapy ask different questions, not competing ones. Seeking mental health support doesn't weaken your faith.",
    category: "Faith & Wellness",
    image: "/BLOG/images/faith-therapy.jpg",
    readTime: "4 min read",
    date: "July 2026",
    publishDate: "2026-07-16",
    author: "Counselor Sama",
    content: `It's a question we hear often, sometimes directly, sometimes in the comments under our own content: **does going to therapy mean my faith isn't strong enough?** For many people considering therapy in Egypt, this isn't a minor hesitation — it can be the single biggest thing standing between them and reaching out for support.

## The Body-Mind Comparison

Start with a simple comparison: the human mind, like the body, is naturally subject to strain. If someone had ongoing pain or noticed something wrong physically, they wouldn't hesitate for a moment to see a doctor. So why do we treat mental and emotional strain so differently — as though needing support there specifically reflects a lack of faith?

For someone who holds their faith seriously, therapy can be understood as making use of the human resources and knowledge available to us, while continuing to hold faith fully at the center. Seeing a doctor for a physical illness was never taken as evidence that someone stopped believing God could heal them. The same logic applies here.

## Two Different Questions, Not Competing Ones

Faith and therapy, at their core, are asking different questions — not conflicting ones.

**Faith asks:** *What does this suffering mean, and how can I find strength through it?*

**Therapy asks:** *What's happening inside me? Where did it come from, and what can I do differently?*

These two questions don't need to contradict each other. It's entirely possible to hold real faith and, at the same time, give yourself the space therapy offers — because the human tools and resources we have access to were themselves part of what allows us to face the same fundamental human experiences: uncertainty, loss, love, suffering, and our own imperfect minds.

## Why This Matters

For many people, the fear that therapy somehow signals weak faith is enough to stop them from ever seeking support — even when they clearly need it, and even when nothing about their faith would actually be compromised by getting that support.

Recognizing that these two things exist on different planes — one spiritual, one practical and psychological — can be the shift that makes reaching out feel possible, rather than like a compromise.

## A Judgment-Free, Culturally Aware Space

At Sama Wellness Therapy, we work with clients across New Giza and Sheikh Zayed who hold their faith as a genuine, important part of their identity — and we never ask anyone to set that aside to benefit from therapy. Sessions are private, respectful, and entirely centered on you, in both Arabic and English.`,
  },
  {
    slug: "how-to-choose-the-right-therapist",
    title: "How to Choose the Right Therapist for You",
    metaTitle:
      "How to Choose the Right Therapist | Sama Wellness",
    metaDescription:
      "Not every therapist is the right fit. Learn what to look for — from specialization to personal connection — and why the match matters.",
    excerpt:
      "Finding a therapist isn't just about credentials. The right match depends on your specific concern, the approach that suits you, and whether you feel genuinely heard.",
    category: "Therapy Insights",
    image: "/BLOG/images/choosing-therapist.jpg",
    readTime: "5 min read",
    date: "September 2026",
    publishDate: "2026-09-06",
    author: "Counselor Sama",
    content: `Deciding to start therapy is one step. Choosing the right therapist is a completely different one — and in many ways, it's the step that determines whether therapy actually works for you.

Most people pick a therapist the way they'd pick a restaurant: based on proximity, a recommendation, or whoever shows up first online. But therapy isn't a commodity. The person sitting across from you shapes the entire experience — and research consistently shows that the therapeutic relationship is one of the strongest predictors of positive outcomes.

## Why the Match Matters More Than the Method

There's a well-documented finding in psychotherapy research called the **common factors model**. It suggests that the specific technique a therapist uses — whether CBT, psychodynamic, or humanistic — accounts for a relatively small percentage of therapeutic outcomes. What matters significantly more is the quality of the relationship between therapist and client.

That doesn't mean technique is irrelevant. It means that even the best technique, delivered by a therapist you don't connect with, is unlikely to produce the results you're looking for.

This is why choosing a therapist isn't just about finding someone qualified. It's about finding someone qualified *for you*.

## What to Actually Look For

## 1. Specialization That Matches Your Concern

Therapists aren't interchangeable. Someone trained in trauma-focused care works differently from someone whose primary experience is with couples. If you're dealing with anxiety, a therapist who specializes in mood disorders will approach your sessions differently from one who primarily works with relationship conflict.

Before you book, ask: **what does this therapist specialize in, and does it align with what I'm going through?**

## 2. An Approach You Can Work With

Different therapeutic approaches suit different people. Some clients want structured homework and measurable goals (CBT). Others benefit from open-ended exploration of patterns and past experiences (psychodynamic). Some need a combination.

You don't need to become an expert in therapeutic modalities — but it helps to know whether you want someone directive or someone who lets you lead. A good therapist will explain their approach early on so you can decide if it resonates.

## 3. A Feeling of Safety — Not Just Comfort

The right therapist won't always make you feel comfortable. Growth involves discomfort. But you should feel **safe** — safe enough to be honest, safe enough to push back, safe enough to say "I don't think that's right for me."

If you leave a session feeling judged, dismissed, or like you're performing for your therapist, that's a signal worth paying attention to.

## 4. Practical Compatibility

This one is often overlooked: does the therapist's schedule work with yours? Are sessions in a location (or format) that's accessible? Is the fee structure transparent and sustainable for you over time?

Therapy isn't a one-time event. It's a process that requires consistency, and practical barriers can quietly erode that consistency if they're not addressed upfront.

## The Assessment Approach

At Sama Wellness Therapy, we don't leave the matching process to chance. Every new client begins with a **personal assessment** — a 15-minute conversation led by Counselor Sama — before being matched with a therapist.

This isn't an intake form. It's a real conversation designed to understand:

- What you're going through specifically
- What kind of therapeutic approach is likely to suit you
- Which therapist on our team is the best fit — based on specialization, communication style, and your preferences

The goal is simple: by the time you sit down for your first full session, you're sitting across from someone who was chosen *for you*, not assigned at random.

## When It's Not the Right Fit

Sometimes, even with the best matching process, a therapist isn't the right fit. That's not a failure — it's information.

If after two or three sessions you feel like you're not connecting, it's worth raising it directly. A good therapist will welcome that conversation, not take it personally. And if a change is needed, it's far better to make it early than to stay in a therapeutic relationship that isn't serving you.

## Serving New Giza & Sheikh Zayed

Sama Wellness Therapy is based in New Giza Meditown, serving clients across New Giza, Sheikh Zayed, and the wider West Cairo area. Our team of 9 licensed therapists covers individual therapy, couples therapy (Gottman Method), CBT, DBT, and trauma-focused care — and every client is personally matched through Counselor Sama's assessment process to ensure the right fit from session one.`,
  },
  {
    slug: "therapeutic-techniques-and-therapist-credentials",
    title: "Therapeutic Techniques We Offer: A Guide to Our Team's Expertise",
    metaTitle:
      "Therapy Techniques & Therapist Credentials | Sama Wellness",
    metaDescription:
      "From Gottman Method to CBT, DBT, and trauma-focused care — explore the therapeutic techniques and credentialed therapists at Sama Wellness.",
    excerpt:
      "Not all therapy looks the same — and it shouldn't. Here's a guide to the therapeutic techniques available at Sama Wellness Therapy, and which therapists bring each one.",
    category: "Therapy Insights",
    image: "/BLOG/images/techniques-infographic.png",
    readTime: "6 min read",
    date: "September 2026",
    publishDate: "2026-09-07",
    author: "Counselor Sama",
    content: `Not all therapy looks the same — and it shouldn't. Different concerns respond to different therapeutic techniques, which is exactly why having a team of therapists with distinct, credentialed specialties matters more than having one generalist trying to cover everything.

Here's a guide to the therapeutic techniques available at Sama Wellness Therapy, and which of our therapists bring each one to the table.

## Gottman Method Couples Therapy

Gottman Method is a research-based approach to couples therapy, built on decades of relationship research identifying the specific patterns — like contempt, criticism, and defensiveness — that predict relationship breakdown. Rather than treating each disagreement as an isolated event, Gottman Method couples therapy works directly on rebuilding the respect, admiration, and connection that stable relationships depend on.

## Gestalt Therapy

Gestalt therapy focuses on present-moment awareness — helping clients understand how they're experiencing a situation right now, rather than only analyzing it intellectually. It's particularly effective for clients working through self-understanding and emotional awareness.

## Cognitive Behavioral Therapy (CBT)

<a href="/blog/cbt-therapy-explained">CBT</a> is one of the most widely researched therapeutic techniques, focused on identifying and reshaping the connection between thoughts, feelings, and behaviors. It's particularly effective for anxiety, depression, and specific negative thought patterns that repeat across situations.

## Dialectical Behavior Therapy (DBT)

<a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/dbt-therapy-explained">DBT</a> builds on CBT with a specific focus on emotional regulation, distress tolerance, and interpersonal effectiveness — often used for clients experiencing intense emotional responses, self-destructive patterns, or difficulty managing overwhelming feelings.

## Trauma-Focused Therapy

Trauma-focused therapy addresses how past distressing experiences continue to shape present-day emotional responses, relationships, and behavior. This includes structured approaches to processing PTSD, as well as broader trauma-informed care.

## Schema Therapy

Schema therapy focuses on identifying deep-rooted patterns — often formed in childhood — that continue to shape how a person relates to themselves and others as adults. It's particularly useful for long-standing relational patterns that haven't responded well to shorter-term approaches.

## Psychosexual & Relationship Therapy

Psychosexual therapy addresses the intersection of intimacy, sexual health, and relationship dynamics — a specialty that remains rare to find in Cairo, and one we're glad to be able to offer.

## Addiction Counseling

Addiction counseling addresses substance use and behavioral addiction through both individual and, where appropriate, family-inclusive counseling.

## Family & Marriage Counseling

For clients navigating family dynamics or marriage-related concerns, family and marriage counseling brings a dedicated specialty to the team.

## Why Having Multiple Specialties on One Team Matters

A single therapist, however skilled, can't be a genuine specialist in every therapeutic technique. Having a team that spans Gottman Method, Gestalt therapy, CBT, DBT, trauma-focused care, schema therapy, psychosexual therapy, and addiction counseling means that whatever you're bringing to therapy, there's a real chance it matches someone's actual area of depth — not just their general practice.

## Therapy Techniques Available in New Giza, near Sheikh Zayed

All of our therapists are based at our clinic in New Giza Meditown, serving clients across New Giza, Sheikh Zayed, and the wider West Cairo area — in both Arabic and English, depending on what feels most comfortable for you.`,
  },
  {
    slug: "gottman-method-couples-therapy-explained",
    title: "What Is Gottman Method Couples Therapy, and How Does It Work?",
    metaTitle: "What Is Gottman Method Couples Therapy? Complete Guide",
    metaDescription:
      "Discover how Gottman Method couples therapy works, what it treats, and how it can help your relationship. Book a free assessment at Sama Wellness.",
    excerpt:
      "Not all couples therapy is built the same way. Gottman Method takes a different starting point: decades of research into what actually predicts whether a relationship thrives or breaks down.",
    category: "Relationships",
    image: "/BLOG/images/gottman-method-house-illustration.jpg",
    readTime: "6 min read",
    date: "September 2026",
    publishDate: "2026-09-08",
    author: "Counselor Sama",
    content: `Not all couples therapy is built the same way. Some approaches focus mainly on communication exercises in the room; others lean on general conflict-resolution techniques. Gottman Method takes a different starting point entirely: decades of direct observation and research into what actually predicts whether a relationship thrives or breaks down.

## Where Gottman Method Comes From

Gottman Method is based on research conducted by Dr. John Gottman, who spent decades studying real couples — observing how they communicated, argued, repaired conflict, and stayed connected over time. That research identified specific, observable patterns that reliably predict relationship outcomes, rather than relying on general theory alone.

This is part of what makes Gottman Method distinct: it's not a loosely applied philosophy, but a structured approach built on identifiable patterns — like contempt, criticism, defensiveness, and stonewalling — that consistently show up in relationships heading toward breakdown, and their opposites, which show up in relationships that stay strong.

## The Four Horsemen

Gottman named four destructive communication patterns **the Four Horsemen**, a direct reference to the Four Horsemen of the Apocalypse — since in his research, these four are the strongest predictors that a relationship is heading toward its end.

They are: **criticism** (attacking a partner's character rather than a specific behavior), **contempt** (disrespect — sarcasm, mockery, a tone of superiority), **defensiveness** (deflecting blame instead of hearing the concern), and **stonewalling** (emotionally shutting down instead of staying engaged). Of the four, <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/contempt-predicts-relationship-breakdown-gottman">contempt in relationships</a> is the single strongest predictor of divorce. Recognizing which Horsemen show up most in a relationship is often one of the first, most clarifying steps in therapy.

## The Sound Relationship House

Gottman Method is also built around a model called **the Sound Relationship House** — a framework that pictures a strong relationship as a house built level by level: love maps, fondness and admiration, turning toward each other, a positive perspective, managing conflict, shared dreams, and shared meaning — all resting on trust and commitment as the foundation.

Gottman Method therapy works through this house level by level, rather than jumping straight to conflict resolution without the foundation underneath it.

## What Gottman Method Actually Looks Like in a Session

A Gottman-trained therapist isn't just listening for what a couple argues about — they're listening for the *pattern* underneath it, and where in the Sound Relationship House the relationship needs the most support. Sessions typically involve:

- Identifying each partner's specific communication patterns, including ones neither partner may be fully aware of
- Rebuilding the levels of the Sound Relationship House that have weakened over time
- Practical tools for repairing conflict in the moment, rather than just avoiding it
- Strengthening admiration and respect between partners, which research shows is one of the strongest protective factors in a relationship

## Who Gottman Method Is For

Gottman Method isn't only for couples in crisis. It's equally suited to:

- Couples wanting to strengthen an already-good relationship
- Couples navigating a specific rupture — an affair, a major disagreement, a loss of trust
- Premarital couples wanting to build strong patterns before problems take root
- Long-term couples going through a major life transition together

## Gottman Method at Sama Wellness Therapy

Our founder and clinical director, Sama Eissa, is certified in Gottman Method and works directly with couples through <a style="color:var(--color-burgundy);text-decoration:underline;" href="/services">couples therapy at Sama</a> — identifying the specific patterns at play in a relationship, and building the tools to shift them, rather than treating each disagreement as an isolated event.

Sessions are available for couples across New Giza, Sheikh Zayed, and the wider Cairo area, in both Arabic and English.`,
  },
  {
    slug: "understanding-trauma",
    title: "Understanding Trauma: What It Is, and How It Shows Up in Daily Life",
    metaTitle:
      "Understanding Trauma & Trauma-Focused Therapy",
    metaDescription:
      "What is trauma, really? Learn what trauma is, how it shows up in daily life, and how trauma-focused therapy at Sama Wellness Therapy can help.",
    excerpt:
      "The word \"trauma\" gets used often, but it's frequently misunderstood. Understanding what it actually is can be the first step toward recognizing it in your own life.",
    category: "Therapy Insights",
    image: "/BLOG/images/trauma-focused-therapy-illustration.jpg",
    readTime: "5 min read",
    date: "September 2026",
    publishDate: "2026-09-09",
    author: "Counselor Sama",
    content: `The word "trauma" gets used often, but it's frequently misunderstood. Many people assume trauma only refers to catastrophic, life-threatening events — an accident, an assault, a war. In reality, trauma is broader and more common than that, and understanding what it actually is can be the first step toward recognizing it in your own life.

## What Trauma Actually Is

Trauma is the lasting emotional and psychological impact left by a distressing or deeply upsetting experience — one that overwhelms a person's ability to cope with it at the time. It's not necessarily about how dangerous or extreme an event was objectively; it's about how it affected the specific person who lived through it.

In many ways, trauma can be understood as an internal conflict that was never fully resolved. Something happened that the mind wasn't able to process, make sense of, or come to terms with in the moment — and rather than settling, it stays unresolved beneath the surface, continuing to influence how a person thinks, feels, and reacts long after the original experience has passed.

This is why two people can go through a similar experience, and one may carry lasting trauma from it while the other doesn't — trauma is shaped by the individual's response, not just by the event itself. It can come from something sudden and dramatic, or from something quieter and more prolonged — an unstable childhood environment, an emotionally unavailable parent, a relationship that chipped away at a person's sense of safety over time.

## How Trauma Shows Up in Daily Life

Trauma doesn't stay in the past. It often continues to shape a person's present-day emotional responses, relationships, and behavior — frequently in ways they're not fully aware of. It can show up as:

- Intense anxiety or emotional reactions to situations that seem, on the surface, relatively minor
- Difficulty trusting others, or repeating relationship patterns a person consciously doesn't want
- A persistent sense of unease or hypervigilance that doesn't seem tied to anything happening right now
- Physical symptoms — tension, sleep difficulties, a nervous system that stays "on alert" even when there's no real threat present
- Avoidance of certain people, places, or situations without always understanding exactly why

These responses aren't a sign of weakness or overreaction. They're the nervous system doing what it learned to do to protect itself — even when that protection is no longer needed in the present.

## How Trauma-Focused Therapy Helps

This is where trauma-focused therapy comes in — as one specific, structured way of helping a person process what wasn't fully processed at the time, and helping the nervous system learn that the present is genuinely different from the past.

Rather than treating trauma the same way as general talk therapy would, trauma-focused therapy accounts for how trauma affects memory, the body, and a person's sense of safety — not just their thoughts. It typically involves building safety and stability first, understanding how the nervous system responds to perceived threat, and gradually working through traumatic material at a pace the person can genuinely tolerate — never rushed, and always led by what the client is ready for.

## Support in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, trauma-informed care is one of our core specialties, with therapists on our team — including Marina Rowes, who focuses specifically on trauma and PTSD — trained to work with clients navigating exactly this kind of history. Sessions are available at our New Giza clinic, serving clients across New Giza, Sheikh Zayed, and the wider West Cairo area, in both Arabic and English.`,
  },
  {
    slug: "understanding-anxiety-and-therapy",
    title: "Understanding Anxiety, and How Therapy Can Help",
    metaTitle:
      "Anxiety Therapy in New Giza | Sama Wellness",
    metaDescription:
      "Constant worry, racing thoughts, or a body that won't relax? Learn how anxiety therapy works at Sama Wellness in New Giza, near Sheikh Zayed.",
    excerpt:
      "Anxiety doesn't always look like panic. Sometimes it's a constant low hum of worry, a racing mind at 2 a.m., or a body that stays tense even when nothing is wrong.",
    category: "Self-Care",
    image: "/BLOG/images/anxiety-therapy-illustration.jpg",
    readTime: "5 min read",
    date: "September 2026",
    publishDate: "2026-09-10",
    author: "Counselor Sama",
    content: `Anxiety doesn't always look like panic. Sometimes it's a constant low hum of worry in the background of everyday life. Sometimes it's a racing mind at 2 a.m., or a body that stays tense even when nothing is actively wrong. Understanding anxiety — what it actually is, and what genuinely helps — is often the first step toward managing it.

## What Anxiety Actually Is

Anxiety is the mind and body's alarm system — designed, in principle, to protect us from real danger. The difficulty is that this system can become overactive, responding to everyday stress, uncertainty, or even thoughts alone as though they were an immediate threat. When that happens consistently, anxiety stops being a helpful signal and starts interfering with daily life, relationships, sleep, and overall wellbeing.

There's an important reframe worth holding onto here: anxiety, even at its most uncomfortable, usually carries a good intention underneath it. It's often trying to protect you from something, prepare you for something, or point you toward something that genuinely needs your attention. In many cases, anxious thoughts are really a conversation with yourself that you've been avoiding having directly — so instead, it surfaces as a looping, uncomfortable stream of "what if" thoughts rather than a clear, single conversation you can actually sit with and resolve.

Anxiety can show up as:

- Persistent worry that's hard to switch off, even when there's no clear immediate problem
- Physical symptoms — a racing heart, tension, difficulty sleeping, stomach issues
- Avoidance of situations that trigger anxious feelings, which can quietly shrink a person's life over time
- Difficulty concentrating, or a mind that jumps between worst-case scenarios

Anxiety and <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/sadness-vs-depression">depression</a> often overlap, and it isn't always easy to tell them apart on your own.

## How Therapy Actually Helps With Anxiety

Anxiety therapy isn't about eliminating anxiety completely — some anxiety is a normal, even useful, part of being human. The goal is to change your relationship to it: understanding where it comes from, reducing its intensity and frequency, and building real tools to manage it when it shows up.

Two of the most well-researched approaches for anxiety are:

**Cognitive Behavioral Therapy (<a href="/blog/cbt-therapy-explained">CBT</a>)** — works by identifying the specific thought patterns that feed anxiety, and building practical tools to interrupt and reshape them. CBT is particularly effective for anxiety rooted in specific worry patterns or negative thought cycles.

**Dialectical Behavior Therapy (DBT)** — builds on CBT with a stronger focus on emotional regulation and distress tolerance, particularly useful when anxiety comes with intense, hard-to-manage emotional responses.

## What Anxiety Therapy Looks Like in Practice

Sessions addressing anxiety typically involve:

- Understanding your specific anxiety triggers and patterns, rather than treating "anxiety" as one generic thing
- Learning practical tools to manage anxious moments as they happen
- Gradually working with, rather than avoiding, the situations anxiety has caused you to shrink away from
- Addressing any deeper patterns — perfectionism, people-pleasing, unresolved past experiences — that may be feeding the anxiety underneath

## Anxiety Therapy in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, several of our therapists are trained in CBT and DBT, working with clients experiencing anxiety at every level of intensity — from everyday overthinking to anxiety that's significantly affecting daily life. Sessions are available at our New Giza clinic, serving clients across New Giza, Sheikh Zayed, and the wider Cairo area, in both Arabic and English.`,
  },
  {
    slug: "is-online-therapy-right-for-you",
    title: "Is Online Therapy Right for You?",
    metaTitle: "Is Online Therapy Right for You? | Sama Wellness",
    metaDescription: "Wondering if online therapy is right for you? Here's how online sessions compare to in-person therapy and who benefits most.",
    updatedDate: "2026-12-15",
    excerpt: "Online therapy has proven to be an effective option for many — but is it right for your situation? Here's an honest look at when it works well, and when in-person is the better fit.",
    category: "Therapy Insights",
    image: "/BLOG/images/online-therapy-cover.jpg",
    readTime: "5 min read",
    date: "September 2026",
    publishDate: "2026-09-22",
    author: "Counselor Sama",
    content: `Sessions are held in person at our New Giza clinic, near Sheikh Zayed, and are also available online.

A few years ago, the idea of sitting with a therapist through a screen felt like a compromise — something you did when you couldn't get to a clinic. That perception has shifted significantly. Online therapy has proven to be an effective option for many mental health concerns, including anxiety, depression, relationship difficulties, and stress management — making quality therapeutic support accessible to people who might not otherwise have it.

That said, in-person therapy remains the gold standard for depth of connection and clinical flexibility. Online therapy isn't a replacement — it's a meaningful alternative when circumstances call for it. The real question is whether it's the right fit for *your* situation, and that depends on a few things worth thinking through honestly.

## When Online Therapy Works Well

Online therapy tends to be a strong fit when:

- **Distance or location is a barrier.** Traffic, travel, or simply being based far from New Giza can make in-person sessions hard to keep up with. Online sessions remove that constraint entirely.
- **You feel more comfortable in your own space.** Some clients find they open up more easily from home. There's no waiting room, no commute afterward where you're still processing — you're already in a place that feels safe.

## When In-Person Is the Better Fit

There are situations where in-person therapy is clearly the stronger choice:

- **You're dealing with something that benefits from physical presence** — certain types of trauma work, for example, or situations where a therapist may need to read body language more closely than a screen allows.
- **Your home environment doesn't offer privacy.** Therapy requires a space where you can speak openly without worrying about being overheard. If that's difficult to arrange at home, in-person sessions at a clinic give you that protected space.
- **You're in active crisis.** If you're experiencing severe distress, in-person care provides a level of immediate support and safety that a screen can't replicate.
- **You have the option to come in person.** When logistics aren't a barrier, in-person sessions offer a richness of connection — the shared physical space, the nonverbal cues, the dedicated environment — that is difficult to fully match through a screen.

This isn't a decision you need to make alone. Your free assessment with Counselor Sama is specifically designed to help determine whether online or in-person sessions are the right fit, based on your individual needs, not a one-size-fits-all recommendation.

## What an Online Session Actually Looks Like

If you haven't done online therapy before, here's what to expect:

- Sessions are conducted via secure video call — the same length and clinical structure as in-person sessions.
- You'll work with the same licensed therapists from the Sama Wellness team, matched to your specific needs by Counselor Sama during your assessment.
- All you need is a stable internet connection, a private space, and a device with a camera. No special software or accounts required.
- Sessions are available in both Arabic and English, with therapists who understand the cultural nuances that matter.

## Who We Work With Online

Our online sessions are available to clients anywhere. Many of our online clients are:

- Arabic-speaking professionals in Riyadh, Jeddah, or the Gulf who want therapy in their own language with a therapist who shares their cultural frame of reference
- Egyptians living abroad who prefer a therapist based in Cairo
- Couples where one partner lives abroad or travels frequently outside Egypt

## The Assessment Comes First

Whether you end up doing therapy online or in-person, the starting point is the same: a free 15-minute assessment with Counselor Sama. During this conversation, Sama will understand your concern, discuss your preferences, and help confirm whether online or in-person sessions are the right fit.

You don't need to decide on the format before reaching out. That's part of what the assessment is for.


**Interested in exploring whether online therapy is right for you?** Reach out to Sama Wellness Therapy — +20 113 094 6556. We serve clients in person at our New Giza clinic, and online, in both Arabic and English.`,
  },
  {
    slug: "premarital-counseling-communication-conflict",
    title: "Premarital Counseling: Learning to Communicate and Handle Conflict Before the Wedding",
    metaTitle: "Premarital Counseling: Communication & Conflict Skills",
    metaDescription: "What premarital counseling covers and how couples learn to communicate and handle conflict before marriage. Free 15-minute assessment in Cairo or online.",
    excerpt: "Every couple argues — what matters is how. Premarital counseling teaches engaged couples the communication and conflict skills that research shows predict whether a relationship lasts.",
    category: "Relationships",
    image: "/BLOG/images/premarital-counseling-communication.jpg",
    readTime: "6 min read",
    date: "October 2026",
    publishDate: "2026-10-13",
    updatedDate: "2026-12-15",
    author: "Counselor Sama",
    content: `Every couple argues. Engaged couples sometimes worry that disagreements are a bad sign — that if they were truly right for each other, they wouldn't fight about money, family, or how to spend a Friday.

The research says otherwise. Healthy couples disagree all the time. What separates relationships that last from those that struggle isn't *whether* a couple argues — it's *how*. And the way you communicate and handle conflict is a skill, which means it can be learned. **Premarital counseling** is one of the best places to learn it, before the habits of marriage are set.

## Why Communication Patterns Form Early

The way a couple handles their first real disagreements tends to become the template for the years that follow. Who raises the issue, how they raise it, whether the other person listens or defends, and how — or whether — the conversation ends: these patterns form quickly, usually without either partner choosing them.

Most of us also bring a conflict style from our families. One partner may have grown up in a home where problems were discussed loudly and resolved quickly. The other may have grown up in a home where conflict was avoided and things were "left to cool down." Neither is wrong — but without understanding each other's style, both partners can end up feeling misunderstood.

## What Gottman Research Teaches About Conflict

In <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/gottman-method-couples-therapy-explained">Gottman Method</a> research, Dr. John Gottman found that certain communication patterns reliably predict whether a relationship will struggle. He called them **the Four Horsemen**:

- **Criticism** — attacking your partner's character instead of describing a specific behavior ("You never think about anyone but yourself")
- **<a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/contempt-predicts-relationship-breakdown-gottman">Contempt</a>** — sarcasm, eye-rolling, mockery, or a tone of superiority; the strongest single predictor of divorce
- **Defensiveness** — deflecting or counter-attacking instead of hearing the concern
- **Stonewalling** — shutting down, going silent, or walking away emotionally in the middle of a conflict

The good news is that each one has an antidote — and those antidotes can be practiced long before the wedding.

## The Skills Premarital Counseling Builds

Premarital counseling focused on communication and conflict usually works on a few core skills:

- **A gentle start-up** — raising a concern by describing how you feel and what you need, rather than blaming. "I felt left out when plans were made without me — can we decide these things together?" lands very differently from "You always ignore me."
- **Listening to understand, not to reply** — reflecting back what your partner said before responding, so both of you feel heard.
- **Repair attempts** — small words or gestures ("Let me try that again," a touch, a bit of humor) that de-escalate a conversation before it spirals. Couples who repair well recover from conflict faster.
- **Taking a break the right way** — recognizing when one of you is too overwhelmed to talk productively (what Gottman calls *flooding*), pausing for at least 20 minutes, and agreeing to come back to the conversation.
- **Accepting influence** — being genuinely open to your partner's perspective, and letting it shape the decision.

## Not Every Problem Needs to Be Solved

One of Gottman's most reassuring findings is that most conflicts between couples are **perpetual problems** — ongoing differences rooted in personality, values, or upbringing that never fully go away. One partner may always be more social; one may always be more careful with money.

Healthy couples don't solve these problems. They learn to talk about them with understanding and humor, without each conversation turning into the same painful argument. Premarital counseling helps you tell the difference between problems you can solve and differences you'll need to manage together — and how to do both.

## The Conversations Worth Having Before Marriage

Communication skills are easiest to practice on real topics. Premarital sessions often give couples a safe space to talk through the subjects most likely to cause conflict later:

- Money, spending, and financial decisions
- The role of each family, visits, and boundaries with in-laws
- Children — whether, when, and how you hope to raise them
- Careers, ambition, and how you'll handle change
- How each of you shows love, and what you need when you're stressed

The goal isn't to agree on everything. It's to know how to disagree well.

## Premarital Counseling in New Giza, near Sheikh Zayed — and Online

At Sama Wellness Therapy, our founder and clinical director Sama Eissa works with engaged and newly married couples using <a style="color:var(--color-burgundy);text-decoration:underline;" href="/services">Gottman Method couples therapy</a>, alongside relationship therapist Samar Samy. Sessions focus on practical communication and conflict management skills that couples can use from the first conversation.

Sessions are held in person at our New Giza clinic, serving couples across New Giza, Sheikh Zayed, and the wider Cairo area, and are also available online. All sessions are available in Arabic and English.

You don't need to be having problems to start. Your free 15-minute assessment with Counselor Sama is where that starts.


**The way you handle conflict matters more than whether you have it — and it can be learned.** Reach out to Sama Wellness Therapy — +20 113 094 6556. In person at our clinic in New Giza, near Sheikh Zayed.`,
  },
  {
    slug: "therapy-for-athletes-elite-performance",
    title: "From Good to Elite: How Therapy Helps Athletes Reach Their Next Level",
    metaTitle: "Therapy for Athletes: The Mental Edge | Sama Wellness",
    metaDescription: "At the top level, everyone is talented. Learn how therapy and CBT build the focus and confidence that take good athletes further. New Giza & online.",
    excerpt: "When the physical gap between competitors shrinks, the mental gap decides the result. Therapy and CBT help athletes build consistency under pressure, steady confidence, and faster recovery from setbacks.",
    category: "Therapy Insights",
    image: "/BLOG/images/therapy-for-athletes.jpg",
    readTime: "7 min read",
    date: "October 2026",
    publishDate: "2026-10-15",
    updatedDate: "2026-12-15",
    author: "Counselor Sama",
    content: `At the highest level of sport, everyone is talented. Everyone trains hard, eats right, and has good coaching. So what separates the athlete who makes the national team, the final, or the Olympics from the one who comes very close?

More and more, the answer is the mind.

When the physical gap between competitors becomes small, the mental gap becomes the difference. That's why elite athletes around the world now train their minds with the same seriousness they bring to the gym and the pitch — not because something is wrong, but because they want to get even better. Therapy, and especially **Cognitive Behavioral Therapy (CBT)**, is one of the most practical ways to do that.

## Why the Mental Game Matters More as You Rise

The higher you go, the more the margins shrink. A hundredth of a second, one point, one decision. At that level, small mental shifts — staying focused for one more minute, recovering from a mistake one play faster, trusting your preparation when the stakes are highest — can be what decides the result.

The demands also grow. More travel, bigger stages, selection pressure, media attention, sponsors, and a training load that leaves little room for anything else. Athletes who reach the top tend to be the ones who learn to manage all of this, not just their sport.

## What Therapy Can Help High-Performing Athletes Build

Working with a therapist isn't only for athletes who are struggling. For athletes who are already performing well, it's a way to build the mental skills that support the next step:

- **Consistency under pressure** — performing on the big stage the way you perform in training, by learning to keep nerves in the range that helps rather than hurts
- **Focus and attention control** — staying fully in the present play, and bringing your attention back quickly when it drifts to the scoreboard, the crowd, or the last mistake
- **Steady, earned confidence** — confidence built on preparation and process, so it doesn't rise and fall with every result
- **Faster recovery from setbacks** — treating a mistake, a loss, or a bad session as information to learn from, rather than something that follows you into the next game
- **Clear goals and sustainable motivation** — connecting your training to what genuinely matters to you, so drive lasts across long seasons and years of preparation
- **Composure in big moments** — finals, trials, selection days, and the first time competing at a new level
- **Balance outside the sport** — handling relationships, studies or work, travel, and expectations, so life off the field supports your performance instead of draining it

## Unleashing Talent That Beliefs Are Holding Back

Some athletes have far more talent than their results show. Coaches see it in training. Teammates see it. Sometimes the athlete feels it too — and yet, when it counts, something holds them back.

Very often, that "something" is a belief. Beliefs we hold about ourselves quietly shape what we try, how freely we play, and how far we let ourselves go. In sport, some of the most common ones sound like:

- *"I'm not the kind of player who wins big games."*
- *"Players like me don't make it to that level."*
- *"If I give everything and still lose, it proves I'm not good enough."*
- *"I need to be perfect before I'm allowed to take risks."*
- *"I always fall apart in finals."*

Many of these beliefs form early — from a harsh coach, a comparison with a sibling or teammate, a painful loss at a young age, or messages from home about what success means. Over time they start to feel like facts. An athlete may hold back without realizing it: playing safe instead of expressing their game, avoiding responsibility in key moments, or easing off just before the finish line, so that a loss never truly tests their ability.

Therapy helps bring these beliefs into the open, understand where they came from, and test them against real evidence — through CBT, and where a pattern runs deeper, through approaches such as <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/therapeutic-techniques-and-therapist-credentials">schema therapy</a>. As those beliefs loosen, athletes often find that the talent was there all along. What changes is that they finally let themselves use it.

## How CBT Works With Athletes

CBT is built on a simple idea: the way we interpret a situation shapes how we feel and what we do next. In high-level sport, that connection is easy to see. Two equally talented athletes walk into the same final. One thinks, *"This is what I've trained for."* The other thinks, *"I can't afford to get this wrong."* Same moment — very different bodies, and often very different results.

With athletes, CBT typically focuses on:

- **Performance-focused self-talk** — short, deliberate cue words and statements that keep attention on the task
- **Spotting thinking traps** — such as all-or-nothing thinking ("Anything less than first is a failure") or overgeneralizing from one bad performance
- **Process goals alongside outcome goals** — giving equal weight to what's in your control: preparation, decisions, effort, and execution
- **Separating performance from self-worth** — so you can take risks, compete freely, and grow, without every result feeling like a verdict on who you are
- **Gradual exposure to pressure** — practicing pressure situations in training so the brain learns to stay calm when they happen for real

## Other Tools That Support Peak Performance

Depending on the athlete and the sport, CBT is often combined with:

- **Mindfulness** — training attention to stay in the moment, a skill that transfers directly to competition
- **Mental rehearsal and imagery** — vividly rehearsing skills, game situations, and big moments, a technique widely used in elite sport
- **Breathing and arousal regulation** — practiced techniques to bring your body to its best performance state on demand
- **DBT skills** — emotion regulation for athletes whose intensity sometimes works against them, on the field or with teammates

## A Simple Pre-Performance Routine Worth Saving

Many top athletes rely on a short, repeatable routine before key moments — a free throw, a serve, a start, a penalty. One example:

- **Breathe** — one slow breath in, and a longer breath out
- **Notice** — name what you feel, without judging it: "Nervous and ready."
- **Cue** — choose one word linked to your task (e.g. "smooth," "explode," "see it")
- **Commit** — act on it fully, and let the result take care of itself

Like any skill, it works best when it's practiced every day in training, so it's automatic when it matters.

## You Don't Need a Problem to Start

Athletes work with strength coaches, nutritionists, and physiotherapists not because they're failing, but because they want an edge. Therapy can play the same role for the mind. Sessions are built around your goals, your sport, and your season — whether you're preparing for a major championship, chasing selection, moving up to a professional level, or simply wanting to compete with more freedom and enjoyment. That's just as true off the field — <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/therapy-for-men-egypt">asking for help is a decision, not a weakness</a>, whether the pressure you're carrying is competitive or personal.

## Therapy for Athletes at Sama Wellness Therapy

At our clinic in New Giza, serving athletes and sporting families from Sheikh Zayed, 6th of October, and across West Cairo, therapists on our team use CBT, DBT, and mindfulness-based approaches to help athletes build the mental side of their performance. Counseling psychologists <a style="color:var(--color-burgundy);text-decoration:underline;" href="/team">Alia El Meteni and Haidy El Masry</a> work with adolescents and adults, which suits both established athletes and young athletes in competitive academies.

Because high-level athletes travel for camps and competitions, sessions are also available online, in Arabic and English — so the work continues wherever your season takes you.

If you're already good, and you're ready to find out how much further you can go — if that's where you are right now, that's exactly what sessions are for.


**The athletes who go furthest train their minds as seriously as their bodies.** Reach out to Sama Wellness Therapy — +20 113 094 6556. In person at our clinic in New Giza, near Sheikh Zayed.`,
  },
  {
    slug: "addiction-treatment-egypt",
    title: "How Addiction Is Treated: A Clear Guide to Recovery, From Substances to Screens",
    metaTitle: "Addiction Treatment & Counseling | Sama Wellness",
    metaDescription: "Can every kind of addiction be treated? Learn how recovery works — from substances to gambling and gaming — and what treatment involves. New Giza & online.",
    excerpt: "Addiction can involve substances, behaviors, or both — and each follows a similar cycle in the brain. This guide explains what addiction actually is, why willpower alone rarely works, and how evidence-based treatment helps.",
    category: "Therapy Insights",
    image: "/BLOG/images/addiction-treatment.jpg",
    readTime: "8 min read",
    date: "November 2026",
    publishDate: "2026-11-02",
    updatedDate: "2026-12-15",
    author: "Counselor Sama",
    reviewedBy: { name: "Kareem Nagi", title: "Addiction Counsellor (Behman Hospital, since 2013)" },
    content: `What do cocaine, a glass of whisky, a betting app, and a video game have in common?

On the surface, very little. But inside the brain, they can follow the same path. Each can become a reliable way to feel relief, comfort, or excitement — until a person finds they keep returning to it even when it's costing them their health, money, relationships, or peace of mind.

That shared path is also why addiction, in all its forms, can be treated. Not with willpower alone, and not overnight — but with the right understanding, the right methods, and the right support. This guide explains how.

## What Addiction Actually Is

Addiction is a pattern of continuing to use a substance or repeat a behavior despite clear harm, along with growing difficulty controlling it. Three features usually show up together:

- **Loss of control** — using more, more often, or for longer than intended, and struggling to cut down
- **Continuing despite consequences** — at work, at home, in relationships, or with health
- **Cravings and dependence** — strong urges, and discomfort or withdrawal when stopping

It isn't a moral failing or a lack of character. Over time, the brain's reward system learns to rely on the substance or behavior to feel "normal," and ordinary sources of pleasure — family, work, hobbies — start to matter less. Understanding that is the starting point for real recovery.

## The Many Faces of Addiction

Addiction can involve substances, behaviors, or both:

- **Alcohol**
- **Cocaine**
- **Party and recreational drugs**
- **Cannabis and hashish**
- **Prescription medications** — such as anti-anxiety medication, sleeping pills, and stimulant medications used to stay focused
- **Other drugs**
- **Gambling and sports-betting apps**
- **Gaming**
- **Compulsive sexual behavior**, including excessive pornography use
- **Social media and phone use**
- **Compulsive shopping**

Some of these are harder to talk about than others. Compulsive sexual behavior, including excessive pornography use, often carries so much shame that people stay silent for years, even with a partner. It follows the same cycle as any other addiction — and it responds to the same kind of confidential, non-judgmental treatment.

The substance or behavior differs, but the underlying cycle — trigger, craving, use, short-term relief, regret — is often strikingly similar. That's why evidence-based treatment methods can be adapted to almost any form of addiction.

## Signs It May Be Time to Get Help

A few honest questions worth saving and asking yourself — or thinking about for someone you love:

- Have I tried to cut down or stop, and found I couldn't?
- Do I use more, or for longer, than I planned?
- Am I hiding how much I use from the people close to me?
- Has it caused problems with my work, studies, money, or relationships?
- Do I feel restless, irritable, or unwell when I stop?
- Has it become my main way of coping with stress, sadness, or boredom?

If several of these feel familiar, it doesn't mean all is lost. It means this is a good moment to talk to someone who understands addiction.

## Why "Just Stop" Rarely Works

Most people struggling with addiction have already tried to stop — often many times. The difficulty isn't a lack of desire to change. It's that addiction usually began as a **solution**: a way to calm anxiety, numb painful memories, escape pressure, fill loneliness, or simply feel something.

Take that solution away without replacing it, and the pull to return is enormous. Effective treatment works on both levels at once: the habit itself, and the need it was meeting.

## How Addiction Is Treated

Effective addiction treatment isn't one technique — it's a combination of evidence-based approaches, matched to the person and the stage of recovery they're in. At Sama Wellness Therapy, treatment draws on:

- **Client-centered motivational work** — many people arrive unsure whether they're ready to change. Rather than pressure or lectures, this approach helps a person explore their own reasons for change, which is what makes change last.
- **Cognitive Behavioral Therapy (CBT)** — identifying the triggers, thoughts, and situations that lead to use, and building practical skills to handle cravings, stress, and difficult emotions differently.
- **Relapse prevention** — mapping high-risk situations, recognizing early warning signs, and building a clear plan for what to do when cravings or setbacks happen.
- **Couples and family counseling** — addiction affects everyone at home. Involving family helps rebuild trust, set healthy boundaries, end cycles of blame and enabling, and turn the family into part of the recovery.
- **Harm reduction, where appropriate** — meeting people where they are, reducing risk and damage while working toward longer-term goals.
- **Treating what sits underneath** — anxiety, depression, trauma, or grief often travel alongside addiction. Our wider team of psychologists can support these alongside addiction counseling.

## When Medical Support Is Needed

For some substances — particularly alcohol, sleeping pills, and anti-anxiety medications — stopping suddenly can be medically dangerous. In these cases, safe recovery may begin with medically supervised withdrawal. Part of good addiction care is recognizing when this is needed, and guiding the person to the right level of medical support before or alongside counseling.

## Recovery Is a Process, Not a Single Moment

Recovery rarely follows a straight line. Setbacks are common, and in good treatment they're treated as information — a chance to understand what happened and strengthen the plan — not as failure or a reason to give up.

What changes over time is real: fewer and weaker cravings, better ways to cope, rebuilt relationships, and a life that slowly fills back up with the things that matter.

## Addiction Counseling at Sama Wellness Therapy

Addiction counseling at Sama Wellness Therapy is led by **Kareem Nagi**, a certified addiction counsellor who has worked at the substance misuse unit of Behman Hospital since 2013, where he previously served as Head of the Addiction Team. Kareem has supported individuals, couples, families, and groups across all stages of recovery — in both inpatient and outpatient settings — and brings a client-centered approach grounded in CBT and relapse prevention.

At our clinic in New Giza, serving clients and families from Sheikh Zayed, 6th of October, and across West Cairo, every conversation is completely confidential. Sessions are available in Arabic and English, in person at our New Giza clinic — including for families supporting a loved one from another city or country.

Whether you're worried about yourself or about someone you love — if that's where you are right now, that's exactly what sessions are for.


**Every form of addiction follows a pattern — and patterns can be changed.** Reach out to Sama Wellness Therapy — 0113 094 6556. In person at our clinic in New Giza, near Sheikh Zayed.`,
  },
  {
    slug: "cbt-therapy-explained",
    title: "What Is CBT (Cognitive Behavioral Therapy), and How Does It Work?",
    metaTitle: "What Is CBT Therapy? How It Works & What to Expect | Sama",
    metaDescription:
      "What is CBT therapy? How cognitive behavioral therapy works, the techniques used, what a session looks like and how many sessions you may need.",
    excerpt:
      "Your thoughts, feelings and actions are connected. CBT helps you see the loop you're stuck in, and gives you practical tools to step out of it.",
    category: "Therapy Insights",
    image: "/BLOG/images/cbt-therapy-explained.png",
    readTime: "6 min read",
    date: "November 2026",
    publishDate: "2026-11-11",
    updatedDate: "2026-12-20",
    author: "Counselor Sama",
    reviewedBy: { name: "Marina Rowes", title: "Counseling Psychologist", href: "/team" },
    // NOTE: one internal link from the original content brief was removed
    // because the target post doesn't exist yet — add it back in once published:
    //   "schema therapy"  -> /blog/schema-therapy-repeating-patterns
    // Mirror the same change in lib/blog-data-ar.ts (AR equivalent of the same word).
    faqs: [
      {
        question: "How long does CBT take?",
        answer:
          "CBT is usually shorter-term than many therapies. Many people work on a specific issue over roughly 8 to 20 sessions, though it depends on what you're dealing with.",
      },
      {
        question: "Is CBT effective?",
        answer:
          "Yes. CBT is one of the most studied forms of psychotherapy, with strong evidence for anxiety, depression, OCD and many other difficulties.",
      },
      {
        question: 'Is CBT only about "thinking positive"?',
        answer:
          "No. CBT isn't about replacing problems with cheerful thoughts. It's about thinking more accurately and flexibly, and then acting in ways that help you, even when things are genuinely hard.",
      },
      {
        question: "Can CBT be done online?",
        answer:
          "Yes. Sessions are held in person at our clinic in New Giza, near Sheikh Zayed, and are also available online.",
      },
    ],
    content: `If you've ever looked into therapy, you've probably seen the letters CBT. It's one of the most widely used and most researched forms of therapy in the world, and for good reason. **CBT therapy**, or Cognitive Behavioral Therapy, is practical, structured, and focused on helping you change what's happening now, not just understand what happened before.

So what actually happens in CBT, and is it right for you?

## What Is Cognitive Behavioral Therapy?

CBT was developed in the 1960s by psychiatrist Dr. Aaron Beck. He noticed that people struggling with depression often had automatic, negative thoughts running in the background, such as "I always fail" or "Nobody really cares about me." Those thoughts shaped how they felt, and how they felt shaped what they did.

CBT is built on one simple idea: **your thoughts, feelings and behaviors are connected.** Change one, and the others start to shift too.

## The Thought–Feeling–Behavior Loop

Here's how the loop often works:

- **A situation:** a friend doesn't reply to your message.
- **An automatic thought:** "They're annoyed with me."
- **A feeling:** anxiety, hurt, maybe shame.
- **A behavior:** you go quiet, avoid them, or keep checking your phone.

The avoidance then seems to confirm the thought, and the loop tightens. CBT helps you slow that loop down, notice the thought, and ask whether it's the only explanation. Maybe they're just busy.

## What CBT Can Help With

CBT has strong research support for a wide range of difficulties, including:

- <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/understanding-anxiety-and-therapy">Anxiety</a>, panic attacks and constant worry
- <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/sadness-vs-depression">Depression</a> and persistent low mood
- OCD (obsessive-compulsive disorder)
- Social anxiety and fear of judgment
- Stress, burnout and perfectionism
- Sleep problems and insomnia
- Low self-esteem and harsh self-criticism

It's also used alongside other approaches — <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/dbt-therapy-explained">DBT</a> is built on CBT and adds skills for very intense emotions, and schema therapy extends it to deeper, long-standing patterns.

## What a CBT Session Looks Like

CBT sessions are collaborative and goal-focused. A typical session might include:

- **Setting an agenda together:** what you most want to work on today
- **Reviewing the week:** what happened, and what you noticed
- **Working on a specific situation:** looking at the thoughts and feelings involved, and testing how accurate or helpful those thoughts are
- **Learning a skill:** for example, catching thinking traps, gradual exposure to something you've been avoiding, or problem-solving
- **Agreeing on practice:** a small, realistic exercise to try before the next session

That between-session practice is a big part of why CBT works. The changes happen in your real life, not only in the therapy room.

## Common CBT Techniques

- **Thought records:** writing down a difficult moment, the thought behind it, and a more balanced alternative
- **Cognitive restructuring:** spotting thinking traps, such as catastrophizing ("this will be a disaster") or mind-reading ("they think I'm useless")
- **Behavioral activation:** reconnecting with meaningful activities to lift low mood
- **Exposure:** facing feared situations step by step, so anxiety loses its grip
- **Problem-solving:** breaking overwhelming problems into manageable steps

## Common Thinking Traps (Cognitive Distortions)

A big part of CBT is learning to notice "thinking traps": automatic patterns that make situations feel worse than they are. Most people recognise at least a few of these in themselves:

1. **Personalization:** blaming yourself for things outside your control. *"My friend is quiet today. I must have done something wrong."*
2. **Black-and-white thinking:** seeing things as all good or all bad, with nothing in between. *"If it isn't perfect, it's a failure."*
3. **Overgeneralization:** treating one bad event as a pattern that will always repeat. *"I didn't get this job. I'll never find work."*
4. **Mental filtering:** focusing only on the negative and ignoring what went well. *"One mistake ruined the whole presentation."*
5. **Mind reading:** assuming you know what others think of you or what they'll do. *"They didn't reply. They must find me annoying."*
6. **Jumping to conclusions:** deciding how things will turn out without enough evidence. *"My manager wants to see me. I'm going to be fired."*
7. **Magnification and minimization:** blowing up problems and mistakes, and shrinking your strengths and successes. *"Anyone could have done that. It doesn't count."*
8. **Should statements:** rigid rules about how you or others must behave. *"I should be able to handle this on my own."*
9. **Emotional reasoning:** treating a feeling as proof of a fact. *"I feel like a failure, so I must be one."*
10. **Labeling:** turning one action into a fixed label. *"I made a mistake, so I'm an idiot."*

Spotting these traps doesn't mean your feelings aren't real. It gives you room to step back, check the evidence, and find a more balanced way to see the situation. That's what CBT practises, session by session.

## Frequently Asked Questions

**How long does CBT take?** CBT is usually shorter-term than many therapies. Many people work on a specific issue over roughly 8 to 20 sessions, though it depends on what you're dealing with.

**Is CBT effective?** Yes. CBT is one of the most studied forms of psychotherapy, with strong evidence for anxiety, depression, OCD and many other difficulties.

**Is CBT only about "thinking positive"?** No. CBT isn't about replacing problems with cheerful thoughts. It's about thinking more accurately and flexibly, and then acting in ways that help you, even when things are genuinely hard.

**Can CBT be done online?** Yes. Sessions are held in person at our clinic in New Giza, near Sheikh Zayed, and are also available online.

## CBT in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, CBT is one of the core approaches <a style="color:var(--color-burgundy);text-decoration:underline;" href="/team">our team</a> uses, including Dr. Sara El Shakankiri, Alia El Meteni, Mohamed Torkey, Haidy El Masry and Kareem Nagi. You can see how it fits alongside our other methods in our <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/therapeutic-techniques-and-therapist-credentials">guide to therapeutic techniques</a>. Sessions are available across New Giza, Sheikh Zayed and the wider Cairo area, in Arabic and English, in person at our clinic.

Your first step is a 15-minute assessment with Counselor Sama, part of your first session, to match you with the right therapist and approach. If you're ready to work on what's happening now, that's exactly what sessions are for.


**Your thoughts aren't always facts, and you can learn to tell the difference.** Reach out to Sama Wellness Therapy — +20 113 094 6556. In person at our clinic in New Giza, near Sheikh Zayed.`,
    references: [
      {
        title: "Depression in adults: treatment and management (NG222)",
        url: "https://www.nice.org.uk/guidance/ng222",
        publisher: "NICE",
      },
      {
        title: "Generalised anxiety disorder and panic disorder in adults: management (CG113)",
        url: "https://www.nice.org.uk/guidance/cg113",
        publisher: "NICE",
      },
      {
        title: "What Is Cognitive Behavioral Therapy?",
        url: "https://www.apa.org/ptsd-guideline/patients-and-families/cognitive-behavioral",
        publisher: "American Psychological Association",
      },
    ],
  },
  {
    slug: "dbt-therapy-explained",
    title: "What Is DBT, and Who Is It For?",
    metaTitle: "What Is DBT (Dialectical Behavior Therapy)? | Sama Wellness",
    metaDescription:
      "Intense emotions that feel hard to control? Learn how DBT (Dialectical Behavior Therapy) works, its four skill areas, and what sessions look like.",
    excerpt:
      "Some feelings arrive at full volume. DBT teaches you to accept the feeling and change what you do with it, both at the same time.",
    category: "Therapy Insights",
    image: "/BLOG/images/dbt-therapy-explained.jpg",
    readTime: "5 min read",
    date: "November 2026",
    publishDate: "2026-11-19",
    updatedDate: "2026-12-15",
    author: "Counselor Sama",
    reviewedBy: { name: "Mohamed Torkey", title: "Clinical Psychologist", href: "/team" },
    faqs: [
      {
        question: "What's the difference between DBT and CBT?",
        answer:
          "CBT focuses mainly on changing unhelpful thoughts and behaviors. DBT builds on CBT but adds acceptance, mindfulness and specific skills for very intense emotions and relationships.",
      },
      {
        question: "How long does DBT take?",
        answer:
          "Full DBT programs often run for six months to a year. DBT-informed individual therapy can be shorter, depending on your goals.",
      },
      {
        question: "Is DBT only for borderline personality disorder?",
        answer:
          "No. It was first developed for that, but DBT skills are now widely used for emotional regulation, impulsivity, relationship conflict, anxiety and low mood. You can read more about the approaches our team uses in our guide to therapeutic techniques.",
      },
    ],
    content: `Some people feel things at full volume. A small criticism lands like an attack. An argument escalates in seconds. A wave of sadness or anger arrives so fast that, by the time it passes, you've already said or done something you regret.

If that sounds familiar, you're not "too sensitive," and you're not broken. You may simply never have been taught the skills to manage emotions that run intense. That's exactly what **DBT therapy**, or Dialectical Behavior Therapy, was built to teach.

## Where DBT Comes From

DBT was developed by psychologist Dr. Marsha Linehan, building on <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/cbt-therapy-explained">Cognitive Behavioral Therapy (CBT)</a>. She found that people with very intense emotions often felt invalidated by therapy that focused only on changing their thoughts and behavior. They needed to feel understood first.

So DBT combines two ideas that might seem to pull in opposite directions. That's the "dialectical" part:

- **Acceptance:** your feelings make sense, given your history and your nervous system. You're doing the best you can.
- **Change:** and you can learn new ways of responding that serve you better.

Holding both at once, without having to choose between them, is the core of DBT.

## The Four DBT Skill Areas

DBT is very practical. It teaches concrete skills in four areas:

- **Mindfulness:** noticing what you're feeling and thinking in the moment, without immediately reacting to it. This is the foundation for everything else.
- **Distress tolerance:** getting through a crisis moment without making it worse. Techniques for riding out an intense urge or emotion until it passes.
- **Emotion regulation:** understanding your emotions, reducing how vulnerable you are to emotional swings, and changing emotions you don't want to stay stuck in.
- **Interpersonal effectiveness:** asking for what you need, saying no, and handling conflict while protecting both the relationship and your self-respect.

## Who DBT Can Help

DBT was originally developed for people with very intense, hard-to-manage emotions, and it's now used much more widely. It can be especially helpful if you:

- Experience emotions that feel overwhelming, sudden or hard to come down from
- Act impulsively when upset, and regret it later (often with anger)
- Have relationships that feel intense, unstable or full of conflict
- Struggle with <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/understanding-anxiety-and-therapy">anxiety</a> or low mood alongside strong emotional reactions
- Turn to unhelpful ways of coping, such as overeating, overspending or shutting down, to escape difficult feelings

You don't need a specific diagnosis to benefit from DBT skills. Many people use them simply to feel calmer and more in control.

## What DBT Therapy Looks Like in a Session

In individual DBT-informed therapy, sessions usually combine:

- Looking at a recent difficult moment in detail, step by step, to understand what triggered it and where a different choice was possible
- Learning and practicing a specific skill, often with a small exercise to try between sessions
- Validation: making sense of why you reacted the way you did, before working on what to change

Progress is gradual and practical. Over time, most people notice they're reacting less automatically, recovering faster after hard moments, and feeling more like themselves.

## Frequently Asked Questions

**What's the difference between DBT and CBT?** <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/cbt-therapy-explained">CBT</a> focuses mainly on changing unhelpful thoughts and behaviors. DBT builds on CBT but adds acceptance, mindfulness and specific skills for very intense emotions and relationships.

**How long does DBT take?** Full DBT programs often run for six months to a year. DBT-informed individual therapy can be shorter, depending on your goals.

**Is DBT only for borderline personality disorder?** No. It was first developed for that, but DBT skills are now widely used for emotional regulation, impulsivity, relationship conflict, anxiety and low mood. You can read more about the approaches our team uses in our <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/therapeutic-techniques-and-therapist-credentials">guide to therapeutic techniques</a>.

## DBT in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, several of our therapists use DBT alongside CBT and other approaches, including Alia El Meteni, Mohamed Torkey, Haidy El Masry and Nancy El Khatib. If your patterns run deeper than single moments, you might also be interested in schema therapy. Sessions are in Arabic and English, held in person at our New Giza clinic near Sheikh Zayed and 6th of October, and are also available online.

Not sure if DBT is the right fit? That's what your free 15-minute assessment with Counselor Sama is for. It's how we match you with the right therapist.


**Your feelings make sense, and you can still learn new ways to respond.** If that's where you are right now, that's exactly what sessions are for.`,
  },
  {
    slug: "therapy-for-men-egypt",
    title: "Therapy for Men: Why Asking for Help Isn't Weakness",
    metaTitle: "Therapy for Men in Egypt: Asking for Help | Sama Wellness",
    metaDescription:
      "Many men carry stress, anger or exhaustion in silence. Learn how distress shows up in men, and why asking for help is strength, not weakness.",
    excerpt:
      "When men don't talk about what they feel, it comes out another way: as anger, overwork or silence. Asking for help is a decision, not a weakness.",
    category: "Therapy Insights",
    image: "/BLOG/images/therapy-for-men-egypt.jpg",
    imagePosition: "center 25%",
    readTime: "5 min read",
    date: "December 2026",
    publishDate: "2026-12-02",
    updatedDate: "2026-12-15",
    author: "Counselor Sama",
    reviewedBy: { name: "Mohamed Torkey", title: "Clinical Psychologist", href: "/team" },
    faqs: [
      {
        question: "Can I ask for a male therapist?",
        answer:
          "Yes. Our team includes male therapists, clinical psychologist Mohamed Torkey and counsellor Kareem Nagi. During your assessment, you can say if you'd feel more comfortable with a man, and that preference is part of how we match you.",
      },
      {
        question: "Is therapy for men confidential?",
        answer:
          "Completely. What you share in sessions stays between you and your therapist, within the standard professional limits around safety.",
      },
      {
        question: "Do I need to know exactly what's wrong before I start?",
        answer:
          "No. Many men start with \"something isn't right\" or \"I'm always angry and I don't know why.\" Working that out is part of what therapy is for.",
      },
    ],
    content: `Many men grow up hearing some version of the same message: be strong, handle it yourself, don't complain. It's often said with love, by fathers and families who want their sons to be capable and resilient. But when it comes to **therapy for men**, that message can quietly keep someone from getting help for years.

Feelings don't disappear when they go unspoken. They find another way out: through irritability, long hours at work, withdrawal, or a body that's constantly tense. Choosing to understand what's happening inside you isn't weakness. It's one of the most deliberate, responsible decisions a person can make.

## Why Men Often Delay Seeking Help

Many men wait longer than they'd like before reaching out for psychological support, often only when something has reached a breaking point. In Egypt and the wider region, a few pressures make that delay even more common:

- **The provider role.** Many men feel responsible for holding everything together, financially and emotionally, for the people around them. Admitting strain can feel like letting them down.
- **Privacy.** There's often a strong sense that personal struggles should stay inside the home, or inside oneself.
- **The idea that therapy is "for other people."** For people in crisis, or for people who can't cope. Not for someone who still goes to work every day. (We unpack this and other <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/common-misconceptions-about-therapy-egypt">common misconceptions about therapy in Egypt</a>.)

None of these come from a bad place. But together, they can keep a man carrying something heavy for years longer than he needs to.

## How Stress and Distress Show Up in Men

Men's distress doesn't always look like sadness. It often shows up as:

- Irritability or a short temper, especially at home
- Working longer and longer hours, or never being able to switch off
- Withdrawing from family and friends, or going quiet in conversations that matter
- Physical symptoms: poor sleep, headaches, tension, stomach problems
- Relying more on distractions, such as phones, gaming or smoking, to avoid thinking
- A sense of numbness, or that nothing feels particularly meaningful anymore

If several of these sound familiar, it isn't a sign that you're failing. It's a sign that something deserves your attention. If anger is the part that stands out, <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/what-anger-is-telling-you">our article on what your anger is trying to tell you</a> goes deeper.

## What Therapy for Men Actually Looks Like

Many men expect therapy to be about crying, or about being asked how they "feel" over and over. In practice, it's usually much more practical than that.

Therapy is a structured conversation with a trained professional, focused on understanding what's driving the stress, anger or exhaustion, and building concrete tools to manage it. Depending on your goals, sessions might focus on:

- Understanding the source of persistent stress, <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/understanding-anxiety-and-therapy">anxiety</a> or anger
- Communication in your marriage or relationship
- Pressure at work, career decisions, or burnout
- Patterns from your own upbringing that still shape how you react today
- Practical techniques, often from <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/cbt-therapy-explained">CBT</a>, for managing difficult thoughts and moments

You set the pace, and you decide what you're ready to talk about. If you're curious what the very first hour involves, here's <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/first-therapy-session-what-to-expect">what to expect in your first therapy session</a>.

## Strength Looks Different Than We Were Taught

There's a quiet kind of strength in deciding to understand yourself better, not just for your own sake, but for the people who depend on you. A man who understands his own reactions is a calmer husband, a more present father and a clearer decision-maker. Therapy isn't a step away from responsibility. Very often, it's a step toward it.

## Frequently Asked Questions

**Can I ask for a male therapist?** Yes. Our team includes <a style="color:var(--color-burgundy);text-decoration:underline;" href="/team">male therapists</a>, clinical psychologist Mohamed Torkey and counsellor Kareem Nagi. During your assessment, you can say if you'd feel more comfortable with a man, and that preference is part of how we match you.

**Is therapy for men confidential?** Completely. What you share in sessions stays between you and your therapist, within the standard professional limits around safety.

**Do I need to know exactly what's wrong before I start?** No. Many men start with "something isn't right" or "I'm always angry and I don't know why." Working that out is part of what therapy is for.

## Therapy for Men in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, we work with men from New Giza and Sheikh Zayed: professionals, fathers, husbands, and young men just starting out. Our <a style="color:var(--color-burgundy);text-decoration:underline;" href="/services">therapy sessions</a> are private and confidential, in Arabic and English, held in person at our New Giza clinic near Sheikh Zayed and 6th of October, and are also available online.

Your first step is a free 15-minute assessment with Counselor Sama, so we can match you with the therapist best suited to what you're dealing with. If you've been carrying something on your own for too long, that's exactly what sessions are for.

If you or someone else is in immediate danger, please call emergency services right away: ambulance 123, police 122. For psychological support at any hour, call the National Psychological Support Hotline (Ministry of Health): 16328.


**Asking for help is a decision, not a weakness.**`,
  },
  {
    slug: "what-anger-is-telling-you",
    title: "What Your Anger Is Trying to Tell You",
    metaTitle: "Anger Management: What Your Anger Is Telling You | Sama",
    metaDescription:
      "Anger isn't the enemy. Learn what sits underneath it, the difference between healthy and harmful anger, and how anger management therapy can help.",
    excerpt:
      "Anger is a messenger. More often than not, it's standing guard over something softer underneath: hurt, fear or shame.",
    category: "Self-Care",
    image: "/BLOG/images/what-anger-is-telling-you.jpg",
    readTime: "5 min read",
    date: "December 2026",
    publishDate: "2026-12-02",
    updatedDate: "2026-12-15",
    author: "Counselor Sama",
    reviewedBy: { name: "Marina Rowes", title: "Counseling Psychologist", href: "/team" },
    faqs: [
      {
        question: "Is anger a mental health problem?",
        answer:
          "Not on its own. Anger is a normal emotion. It becomes a problem when it's frequent, intense, hard to control, or harming your relationships, work or health. Sometimes it can also be a sign of something else, such as depression, anxiety, trauma or ADHD, which a therapist can help you look into.",
      },
      {
        question: "Can therapy really help with anger issues?",
        answer:
          "Yes, for many people. Approaches like CBT, DBT and Gestalt therapy can help people recognize triggers earlier, understand what's underneath, and respond in ways they don't regret.",
      },
      {
        question: "What if I swallow my anger instead of exploding?",
        answer:
          "That's just as worth working on. Suppressed anger often turns into resentment, distance or physical symptoms. Therapy helps you express it safely instead.",
      },
    ],
    content: `Anger has a bad reputation. It gets us into arguments, damages relationships, and leaves us feeling ashamed afterwards. So many people learn to do one of two things with it: let it explode, or swallow it completely.

Neither works well for long. That's because anger itself isn't the problem. Good **anger management** doesn't start with getting rid of anger. It starts with understanding it, because anger is a messenger, and the message is usually worth hearing.

## What Anger Actually Is

Anger is a natural emotion that signals something feels wrong: a boundary has been crossed, a need hasn't been met, or something we value is under threat. In that sense, anger can be protective and even useful. It gives us the energy to stand up for ourselves and others.

But anger is also often what psychologists describe as a **secondary emotion**. It shows up quickly, on the surface, to protect something more vulnerable underneath.

## The Iceberg Underneath

A helpful way to picture anger is as the tip of an iceberg. Above the water is the part everyone sees: the raised voice, the sharp words, the slammed door. Below the waterline are the feelings that are harder to show:

- **Hurt:** "You don't care about what matters to me."
- **Fear:** "I'm going to lose this, or lose you."
- **Shame:** "I feel small, judged or not good enough."
- **Exhaustion:** "I have nothing left, and no one sees it."
- **Helplessness:** "Nothing I do changes anything."

Anger feels stronger and safer than these feelings, so it often steps in front of them. Understanding what's underneath is usually the key to responding differently.

## Healthy Anger vs Harmful Anger

Healthy anger is proportionate, expressed clearly, and aimed at solving a problem: "I felt dismissed when that decision was made without me. I want us to decide these things together."

Anger becomes harmful when it:

- Comes out as shouting, insults, threats or <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/contempt-predicts-relationship-breakdown-gottman">contempt</a>
- Is far stronger than the situation calls for
- Is directed at people who aren't the cause, often family at the end of a hard day
- Leaves you or others feeling unsafe
- Is so suppressed that it turns into resentment, coldness or physical tension

Swallowed anger doesn't disappear. It often reappears as irritability, headaches, sleep problems, or a slow, quiet distance in relationships. (For many men in particular, anger is the main way distress shows; see <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/therapy-for-men-egypt">therapy for men</a>.)

## What Anger Management Therapy Looks Like

Therapy isn't about getting rid of anger. It's about understanding it, and choosing what to do with it. Sessions might involve:

- Identifying your triggers and the early body signals that anger is building
- Exploring what sits underneath the anger, often with present-moment awareness work from **Gestalt therapy**, which helps you notice what you're feeling as it happens
- Learning practical skills from <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/dbt-therapy-explained">DBT</a> to pause, regulate and respond rather than react
- Practicing how to express anger clearly and respectfully, so the message is heard
- Understanding patterns from your past, such as how anger was handled in your family growing up (it's healthy to <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/talking-about-family-in-therapy">talk about your family in therapy</a>)

## Frequently Asked Questions

**Is anger a mental health problem?** Not on its own. Anger is a normal emotion. It becomes a problem when it's frequent, intense, hard to control, or harming your relationships, work or health. Sometimes it can also be a sign of something else, such as depression, anxiety, trauma or ADHD, which a therapist can help you look into.

**Can therapy really help with anger issues?** Yes, for many people. Approaches like <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/cbt-therapy-explained">CBT</a>, DBT and Gestalt therapy can help people recognize triggers earlier, understand what's underneath, and respond in ways they don't regret.

**What if I swallow my anger instead of exploding?** That's just as worth working on. Suppressed anger often turns into resentment, distance or physical symptoms. Therapy helps you express it safely instead.

## Anger Support in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, <a style="color:var(--color-burgundy);text-decoration:underline;" href="/team">our therapists</a> work with <a style="color:var(--color-burgundy);text-decoration:underline;" href="/services">individuals and couples</a> from New Giza and Sheikh Zayed who want a better relationship with their anger. Sessions are confidential and in Arabic and English, held in person at our New Giza clinic near Sheikh Zayed and 6th of October, and are also available online.

Your first step is a free 15-minute assessment with Counselor Sama, to match you with the right therapist. If your anger has been costing you more than it should, that's exactly what sessions are for.

If you or someone else is in immediate danger, please call emergency services right away: ambulance 123, police 122. For psychological support at any hour, call the National Psychological Support Hotline (Ministry of Health): 16328.


**Anger is a message worth hearing, not a feeling to fear.**`,
  },
  {
    slug: "sadness-vs-depression",
    title: "Is It Sadness or Depression? How to Tell the Difference",
    metaTitle: "Sadness vs Depression: How to Tell the Difference | Sama",
    metaDescription:
      "Feeling low for weeks? Learn the difference between sadness and depression, the signs to watch for, and how therapy for depression can help.",
    excerpt:
      "Everyone feels low sometimes. Depression isn't simply deeper sadness; it's losing access to the things that used to matter.",
    category: "Self-Care",
    image: "/BLOG/images/sadness-vs-depression.jpg",
    readTime: "6 min read",
    date: "December 2026",
    publishDate: "2026-12-23",
    author: "Counselor Sama",
    faqs: [
      {
        question: "How long does depression last without treatment?",
        answer:
          "It varies. Some episodes ease within months, while others last much longer or come back. Getting support early usually shortens the episode and lowers the chance of it returning.",
      },
      {
        question: "How do I find the right therapist for depression?",
        answer:
          "Look for a licensed therapist trained in evidence-based approaches such as CBT, and someone you feel comfortable talking to. Our guide on how to choose the right therapist walks through what to look for.",
      },
    ],
    content: `Everyone feels low sometimes. A hard week, a disappointment, a loss: sadness is a normal and healthy response to life. But sometimes the low feeling doesn't lift, and you start to wonder whether it's something more. **Depression** isn't simply deeper sadness. It's a different experience, and knowing the difference can help you decide what you need.

## What Sadness Usually Looks Like

Sadness is usually connected to something. You can often name what's hurting: a conflict, a change, a loss. It comes in waves. You might cry, feel heavy for a few days, and still laugh at a friend's joke or enjoy a good meal in between.

Sadness tends to ease with time, rest and support. It hurts, but it doesn't take everything else away with it.

## What Depression Actually Is

Depression is less about feeling sad and more about losing access to the things that used to matter. Many people describe it as flat, empty or numb rather than sad. Things you used to enjoy feel pointless. Getting out of bed, answering a message, or taking a shower can feel like too much.

Psychologists call this loss of pleasure *anhedonia*, and it's one of the clearest signs that what you're feeling may be more than sadness. Depression also doesn't always need a clear reason. It can arrive when life looks fine from the outside, which often adds guilt on top: "I have no reason to feel like this."

## Signs of Depression to Watch For

The World Health Organization describes a depressive episode as low mood or loss of interest that lasts most of the day, nearly every day, for at least two weeks. Signs can include:

- Feeling low, empty or hopeless most days
- Losing interest in things you used to enjoy
- Sleeping much more or much less than usual
- Changes in appetite or weight
- Feeling tired or drained even after rest
- Trouble concentrating or making decisions
- Feeling worthless or carrying heavy guilt
- Pulling away from friends and family
- Irritability, especially in men, which is often missed as a sign

Depression often shows up alongside <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/understanding-anxiety-and-therapy">anxiety</a>, and sometimes alongside burnout, so it can be hard to untangle on your own.

## Why Depression Isn't Something to Push Through

Many people try to wait it out or "be stronger." But depression isn't a sign of weakness or a lack of faith, and willpower alone rarely shifts it. Left without support, it can affect work, relationships and physical health, and it often lasts longer than it needs to.

The good news is that depression is treatable. Most people who get the right support notice real change.

## How Therapy for Depression Helps

Therapy gives you a space to understand what's happening and to start moving again, at your own pace. Depending on what fits you, sessions might include:

- <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/cbt-therapy-explained">CBT</a> (Cognitive Behavioral Therapy), which helps you notice the harsh, automatic thoughts that keep depression going and test them against reality
- Behavioral activation: small, manageable steps back towards the activities and people that give your life meaning
- Exploring underlying patterns, such as loss, family dynamics or long-standing beliefs about yourself

## Frequently Asked Questions

**How long does depression last without treatment?** It varies. Some episodes ease within months, while others last much longer or come back. Getting support early usually shortens the episode and lowers the chance of it returning.

**How do I find the right therapist for depression?** Look for a licensed therapist trained in evidence-based approaches such as CBT, and someone you feel comfortable talking to. Our guide on <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/how-to-choose-the-right-therapist">how to choose the right therapist</a> walks through what to look for.

## Depression Support in New Giza, near Sheikh Zayed

At Sama Wellness Therapy, <a style="color:var(--color-burgundy);text-decoration:underline;" href="/team">our therapists</a> work with <a style="color:var(--color-burgundy);text-decoration:underline;" href="/services">adults and adolescents</a> from New Giza and Sheikh Zayed who are dealing with low mood and depression. Sessions are confidential and in Arabic and English, held in person at our New Giza clinic near Sheikh Zayed and 6th of October, and are also available online.

Your first step is a free 15-minute assessment with Counselor Sama, to match you with the right therapist. If you're not sure what to expect, here's <a style="color:var(--color-burgundy);text-decoration:underline;" href="/blog/first-therapy-session-what-to-expect">what happens in a first therapy session</a>. If the heaviness has been with you for a while, that's exactly what sessions are for.

If you or someone else is in immediate danger, please call emergency services right away: ambulance 123, police 122. For psychological support at any hour, call the National Psychological Support Hotline (Ministry of Health): 16328.


**Depression is treatable, and you don't have to push through it alone.**`,
    references: [
      {
        title: "Depression",
        url: "https://www.who.int/news-room/fact-sheets/detail/depression",
        publisher: "World Health Organization",
      },
      {
        title: "Depression",
        url: "https://www.nimh.nih.gov/health/topics/depression",
        publisher: "National Institute of Mental Health",
      },
      {
        title: "Depression in adults: treatment and management (NG222)",
        url: "https://www.nice.org.uk/guidance/ng222",
        publisher: "NICE",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured);
}

export function getGridPosts(): BlogPost[] {
  return blogPosts.filter((p) => !p.featured);
}
