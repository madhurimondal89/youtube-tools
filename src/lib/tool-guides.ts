import type { Tool, ToolCategory } from "./tools-registry";

export interface ToolGuideData {
  overview: string[];
  howItWorks: string[];
  bestPractices: string[];
  useCases: { title: string; detail: string }[];
  mistakesToAvoid: string[];
  exampleWorkflow: {
    input: string;
    output: string;
    takeaway: string;
  };
}

const CATEGORY_CONTEXT: Record<
  ToolCategory,
  {
    pillar: string;
    audience: string;
    workflowNote: string;
    bestPracticePool: string[];
    mistakePool: string[];
  }
> = {
  download: {
    pillar: "fast media extraction, transcript saving, and offline creator asset backups",
    audience: "video editors, podcasters, researchers, and creators backing up their own uploads",
    workflowNote:
      "Having clean access to transcripts, thumbnails, audio streams, and caption files makes repurposing and archiving channel content effortless.",
    bestPracticePool: [
      "Verify that you have creator permission or fair-use rights before reusing third-party media assets.",
      "Choose the highest native resolution or bitrate available so exported clips and graphics stay sharp in your editor.",
      "Download SRT or plain-text transcripts to repurpose spoken tutorials into blog posts, newsletters, and study guides.",
      "Keep organized project folders by video ID or upload date so extracted assets are easy to locate later.",
    ],
    mistakePool: [
      "Re-uploading another creator's video or audio without permission, which triggers copyright claims.",
      "Saving compressed preview images instead of full MaxRes 1280x720 or 1080p assets.",
      "Forgetting to strip timestamps when converting downloaded SRT captions into readable articles.",
    ],
  },
  seo: {
    pillar: "YouTube search discovery, click-through rate optimization, and metadata indexing",
    audience: "channel managers, SEO strategists, and creators targeting organic search traffic",
    workflowNote:
      "YouTube indexes spoken transcripts, video titles, descriptions, and tag clusters together to determine search intent relevance.",
    bestPracticePool: [
      "Place your primary target keyword naturally near the front of your video title without sacrificing human readability.",
      "Align your first two description sentences with the exact problem your viewer searched for, because search snippets display those lines.",
      "Review competitor metadata across three to five top-ranking videos in your niche before finalizing your tag set.",
      "Track click-through rate alongside average view duration in YouTube Studio so metadata promises match actual retention.",
    ],
    mistakePool: [
      "Stuffing dozens of unrelated trending keywords into descriptions or tags, which dilutes topic relevance.",
      "Copying competitor titles word for word instead of adapting the hook and angle for your own channel authority.",
      "Ignoring long-tail search phrases where smaller and mid-sized channels can realistically rank on page one.",
    ],
  },
  ai: {
    pillar: "rapid creative ideation, retention-focused scripting, and structured content drafting",
    audience: "solo creators, faceless channels, scriptwriters, and production teams scaling output",
    workflowNote:
      "Effective AI assistance speeds up outlining, hook testing, and metadata drafting while leaving final storytelling and voice to the creator.",
    bestPracticePool: [
      "Treat generated scripts and hooks as structured first drafts, then inject personal stories, examples, and pacing cues.",
      "Test three to five title and hook variations before recording so your opening 15 seconds match the thumbnail promise.",
      "Keep sentences concise and conversational for spoken delivery, avoiding dense essay phrasing that slows pacing.",
      "Pair AI-drafted descriptions and chapters with accurate timestamps so viewers and search crawlers scan topics effortlessly.",
    ],
    mistakePool: [
      "Publishing raw generated text without editing for your channel tone, factual accuracy, and audience vocabulary.",
      "Writing long, slow introductions that delay the core payoff promised in the title and thumbnail.",
      "Using identical formatting on every upload instead of adapting structure to tutorials, reviews, or commentary.",
    ],
  },
  visual: {
    pillar: "visual packaging, thumbnail legibility, and channel brand consistency across devices",
    audience: "thumbnail designers, video editors, and creators optimizing browse and suggested CTR",
    workflowNote:
      "Most YouTube impressions occur on mobile feeds and living-room TVs, where thumbnail contrast and clear focal points determine clicks.",
    bestPracticePool: [
      "Inspect your thumbnail at small mobile dimensions to confirm text stays legible at three to four words maximum.",
      "Use high foreground-to-background contrast so faces, subjects, and callout graphics separate cleanly in both dark and light themes.",
      "Keep channel banners centered within the 1546x423 safe zone so logos and schedules never clip on phones.",
      "Download and study top-performing thumbnails in your niche to spot recurring color palettes and composition patterns.",
    ],
    mistakePool: [
      "Repeating the exact video title inside the thumbnail instead of creating complementary curiosity.",
      "Crowding edges with small text or badges that get covered by the video duration timestamp on mobile.",
      "Uploading low-resolution assets that appear blurry on 4K TVs and desktop homepages.",
    ],
  },
  analytics: {
    pillar: "data-driven channel auditing, engagement benchmarking, and competitor intelligence",
    audience: "growth-focused YouTubers, media buyers, and agencies evaluating channel performance",
    workflowNote:
      "Raw view counts rarely tell the full story; comparing engagement ratios, upload cadence, and topic velocity reveals what truly drives growth.",
    bestPracticePool: [
      "Compare engagement rate (likes and comments relative to views) across recent uploads rather than relying on lifetime averages.",
      "Audit upload frequency and video length alongside breakout hits to identify formats the algorithm currently rewards.",
      "Benchmark your channel metrics against peers of similar subscriber size for realistic growth targets.",
      "Revisit older evergreen videos quarterly to spot candidates for title, thumbnail, or pinned-comment updates.",
    ],
    mistakePool: [
      "Judging channel health solely by subscriber count instead of active view velocity and returning-viewer ratio.",
      "Chasing one-off viral outliers without checking whether the audience stayed for subsequent uploads.",
      "Making major format pivots after only one or two underperforming videos.",
    ],
  },
  calculators: {
    pillar: "transparent creator revenue modeling, CPM/RPM forecasting, and milestone planning",
    audience: "monetized creators, aspiring YouTube partners, sponsors, and media planners",
    workflowNote:
      "AdSense payouts vary sharply by viewer geography, advertiser seasonality, and content niche, making range-based modeling essential.",
    bestPracticePool: [
      "Distinguish between CPM (what advertisers pay per 1,000 ad impressions) and RPM (your net take-home per 1,000 total views).",
      "Model conservative, realistic, and optimistic scenarios because Q4 ad budgets often double Q1 rates.",
      "Track watch-hour momentum weekly when working toward the 4,000-hour or 10M Shorts monetization thresholds.",
      "Combine AdSense projections with sponsorship, affiliate, and digital product revenue for an accurate business forecast.",
    ],
    mistakePool: [
      "Assuming global average RPM applies equally to every country and niche.",
      "Expecting Shorts views to generate the same per-1,000-view payout as long-form eight-minute+ videos.",
      "Ignoring YouTube's 45% revenue share when estimating net earnings from gross advertiser CPM.",
    ],
  },
  productivity: {
    pillar: "streamlined publishing workflows, clean link sharing, and cross-platform formatting",
    audience: "creators, social media managers, editors, and educators sharing YouTube content",
    workflowNote:
      "Removing repetitive formatting friction saves hours every week across descriptions, embeds, timestamps, and community posts.",
    bestPracticePool: [
      "Strip tracking parameters such as si= and feature= before sharing links in newsletters, show notes, or documentation.",
      "Use exact timestamped URLs when referencing key moments in tutorials, podcasts, or sponsor segments.",
      "Verify character limits for YouTube titles, descriptions, and bio fields before publishing across platforms.",
      "Keep reusable embed snippets and formatted templates handy for consistent website and blog integration.",
    ],
    mistakePool: [
      "Sharing messy tracking URLs that break clean attribution or look cluttered in social posts.",
      "Publishing long-form guides or interviews without clickable chapter timestamps for viewer navigation.",
      "Forgetting to check how titles and descriptions truncate on mobile feeds before hitting publish.",
    ],
  },
};

const TOOL_EXAMPLES: Record<
  string,
  { input: string; output: string; takeaway: string }
> = {
  "thumbnail-downloader": {
    input: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    output: "Instant 1280x720 HD and 1920x1080 MaxRes thumbnail links ready for one-click download.",
    takeaway: "Use extracted thumbnails for design inspiration, mood boards, or recovering lost channel artwork.",
  },
  "tags-extractor": {
    input: "Any public YouTube video or Shorts URL in your target niche",
    output: "Complete list of hidden video tags, keyword phrases, and copy-ready metadata.",
    takeaway: "Identify secondary keywords and spelling variations top-ranking creators include for discovery.",
  },
  "ai-script-writer": {
    input: "Video topic: '5 Camera Settings for Crisp YouTube Videos' + Energetic tone",
    output: "Structured hook, intro, numbered body segments, retention transitions, and outro CTA.",
    takeaway: "Cut pre-production scripting time in half while maintaining a clear retention arc.",
  },
  "earnings-calculator": {
    input: "150,000 monthly views at $4.50 estimated RPM",
    output: "Projected daily, monthly ($675), and annual ($8,100) AdSense earnings breakdown.",
    takeaway: "Forecast channel revenue across seasonal CPM shifts before committing to production budgets.",
  },
  "seo-score-checker": {
    input: "Public YouTube video URL",
    output: "Composite SEO score out of 100 with checks on title length, description depth, and tag coverage.",
    takeaway: "Spot missing keyword placements and quick optimization wins before promoting a video.",
  },
  "monetization-checker": {
    input: "Channel URL or @handle",
    output: "Public monetization indicator, subscriber tier check, and YPP readiness signals.",
    takeaway: "Verify whether competitor channels or potential sponsorship partners run monetization ads.",
  },
  "channel-analytics": {
    input: "Channel URL or @handle",
    output: "Subscriber overview, total views, average views per video, and engagement breakdown.",
    takeaway: "Benchmark any public channel's momentum and content consistency in seconds.",
  },
  "cpm-calculator": {
    input: "$2,500 ad spend and 200,000 impressions",
    output: "Calculated $12.50 CPM with cost-efficiency comparison across niches.",
    takeaway: "Evaluate sponsor pricing or campaign reach using standardized CPM math.",
  },
  "subtitle-downloader": {
    input: "Public YouTube video URL",
    output: "Downloadable transcript in SRT, VTT, or clean plain text without timestamps.",
    takeaway: "Repurpose video scripts into blog posts, newsletters, study notes, or social threads.",
  },
  "audio-extractor": {
    input: "Public YouTube video URL",
    output: "Clean audio stream format overview and extraction options.",
    takeaway: "Review podcast-ready audio formats and bitrates quickly from your browser.",
  },
};

export function getToolGuide(tool: Tool): ToolGuideData {
  const ctx = CATEGORY_CONTEXT[tool.category];

  const overview = [
    `${tool.name} is a free, browser-based utility built for ${ctx.audience}. Focused on ${ctx.pillar}, it helps you execute key tasks directly without creating an account, installing browser extensions, or paying for bloated software suites.`,
    `${tool.description} ${ctx.workflowNote} Whether you publish weekly long-form tutorials, daily YouTube Shorts, or client campaigns, having fast, reliable access to ${tool.name} keeps your workflow focused on content quality and measurable growth.`,
  ];

  const howItWorks = [
    `Open ${tool.name} and review the input field at the top of the workspace.`,
    tool.category === "calculators"
      ? `Enter your channel metrics, view counts, watch hours, or budget figures into the calculator controls.`
      : tool.category === "ai"
      ? `Enter your video topic, niche keyword, or draft context, and select your preferred style or tone.`
      : `Paste a valid YouTube video URL, Shorts link, playlist link, or channel @handle into the input bar.`,
    `Run the tool to process the data immediately in your browser and inspect the structured breakdown below.`,
    `Copy the formatted output, export the asset, or jump to a related utility in the sidebar to continue optimizing your upload.`,
  ];

  const customExample = TOOL_EXAMPLES[tool.slug];
  const exampleWorkflow = customExample ?? {
    input:
      tool.category === "calculators"
        ? `Sample creator metrics entered into ${tool.name}`
        : tool.category === "ai"
        ? `Topic prompt or keyword cluster related to your next upload`
        : `Public YouTube video URL or channel @handle`,
    output: `Structured, copy-ready ${tool.shortName} insights formatted for immediate creator use.`,
    takeaway: `Apply the results from ${tool.name} directly to your YouTube Studio upload checklist to save time and improve consistency.`,
  };

  return {
    overview,
    howItWorks,
    bestPractices: ctx.bestPracticePool,
    useCases: [
      {
        title: "Solo YouTube Creators",
        detail: `Speed up pre-publish checks and handle ${tool.shortName.toLowerCase()} tasks in seconds without switching between paid dashboards.`,
      },
      {
        title: "Channel Managers & Editors",
        detail: `Standardize repeatable quality checks across client channels and export clean results for team reviews.`,
      },
      {
        title: "Content & SEO Strategists",
        detail: `Research niche benchmarks, validate metadata decisions, and uncover actionable patterns before scripting new videos.`,
      },
    ],
    mistakesToAvoid: ctx.mistakePool,
    exampleWorkflow,
  };
}
