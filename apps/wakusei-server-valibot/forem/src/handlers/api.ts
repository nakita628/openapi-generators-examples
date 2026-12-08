import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AgentSessionIndexSchema,
  AgentSessionShowSchema,
  ArticleIndexSchema,
  ArticleSchema,
  BadgeAchievementSchema,
  BadgeSchema,
  BillboardCampaignSchema,
  BillboardSchema,
  CommentSchema,
  ConceptSchema,
  EventInputSchema,
  EventMembershipSchema,
  EventMembershipsResponseSchema,
  EventSchema,
  ExtendedTagSchema,
  ExtendedUserSchema,
  FollowedTagSchema,
  ImageUrlSchema,
  OrganizationSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  PollTextResponseSchema,
  PollVoteSchema,
  RecommendedArticlesListSchema,
  RequestRedirectSchema,
  SegmentSchema,
  SubforemSchema,
  SurveyInputSchema,
  SurveySchema,
  SurveyWithPollsSchema,
  TagSchema,
  TrendSchema,
  UserInviteParamSchema,
  UserSchema,
  VideoArticleSchema,
} from '../components'

export const getApiAgentSessions = os
  .route({
    method: 'GET',
    path: '/api/agent_sessions',
    tags: ['agent_sessions'],
    summary: "list the authenticated user's agent sessions",
    description:
      "Retrieve a list of the authenticated user's agent sessions.\n\n### Agent Sessions Overview:\n- Agent sessions represent coding conversation transcripts uploaded from CLI tools (like Claude Code).\n- Used by the developer portal to render interactive walkthroughs or session summaries.\n- Requires authentication.",
    successDescription: 'successful',
  })
  .output(v.array(AgentSessionIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAgentSessions = os
  .route({
    method: 'POST',
    path: '/api/agent_sessions',
    tags: ['agent_sessions'],
    summary: 'upload a new agent session',
    description:
      'Upload a new agent session.\n\n### S3 Upload Workflow:\n1. Call the S3 presign endpoint to obtain a direct upload URL for the raw session transcript file.\n2. Upload the raw transcript to S3 with a PUT to `presigned_url`, sending exactly the returned `headers`.\n3. Send a POST request to this endpoint with the S3 key (`s3_key`) and the pre-parsed, curated JSON payload (`curated_data`).',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      title: v.optional(
        v.pipe(v.string(), v.description('Title for the session (auto-generated if omitted)')),
      ),
      curated_data: v.pipe(
        v.string(),
        v.description('JSON string of curated session data with messages array and metadata.'),
      ),
      s3_key: v.optional(
        v.pipe(v.string(), v.description('S3 object key from presign endpoint (optional).')),
      ),
      tool_name: v.optional(
        v.pipe(
          v.picklist([
            'antigravity_cli',
            'claude_code',
            'codex',
            'gemini_cli',
            'github_copilot',
            'opencode',
            'pi',
          ]),
          v.description('Tool that produced the session (e.g. claude_code, codex).'),
        ),
      ),
    }),
  )
  .output(AgentSessionIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAgentSessionsId = os
  .route({
    method: 'GET',
    path: '/api/agent_sessions/{id}',
    tags: ['agent_sessions'],
    summary: 'show details for an agent session',
    description:
      'Retrieve details for a single agent session by unique slug or ID.\n\n### Integration Tip:\n- Returns the complete session structure including parsed message logs, token counts, slices, and tool execution metadata.',
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .output(AgentSessionShowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAgentSessionsPresign = os
  .route({
    method: 'POST',
    path: '/api/agent_sessions/presign',
    tags: ['agent_sessions'],
    summary: 'request a presigned URL to upload raw session transcript to S3',
    description:
      'Generate an S3 presigned PUT URL and object key for uploading raw session transcripts directly to S3.\n\n### Upload Rules:\n- Declare the exact size of the file in bytes as `content_length`. The maximum is 10485760 bytes (10MB), the same limit applied to curated session data.\n- PUT the file to `presigned_url` within 15 minutes, sending exactly the returned `headers`. The size is part of the signature, so S3 rejects a body of any other length.\n- Rate limited per user to a configurable number of URLs per configurable window (by default 20 per hour), counted whether or not a session is later created. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable uploads.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      content_length: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10485760)),
        v.description('Exact size of the raw transcript in bytes.'),
      ),
    }),
  )
  .output(
    v.object({
      s3_key: v.string(),
      presigned_url: v.string(),
      headers: v.pipe(
        v.object({
          'Content-Type': v.string(),
          'Content-Length': v.string(),
          'x-amz-acl': v.string(),
        }),
        v.description(
          'Headers to send with the PUT to presigned_url. Each is part of the signature.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAgentSessionsIdRawUrl = os
  .route({
    method: 'GET',
    path: '/api/agent_sessions/{id}/raw_url',
    tags: ['agent_sessions'],
    summary: 'request a presigned S3 GET URL to download the raw session transcript',
    description:
      'Retrieve a temporary presigned GET URL to download the original raw transcript file from S3.',
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ raw_url: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsTotals = os
  .route({
    method: 'GET',
    path: '/api/analytics/totals',
    tags: ['analytics'],
    summary: 'Retrieve analytics totals',
    description:
      "Retrieve aggregated lifetime stats (views, reactions, comments) for articles.\n\n### Scope Control:\n- Specify `article_id` to query a single post's metrics.\n- Specify `organization_id` to retrieve metrics across all articles owned by the target organization.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsHistorical = os
  .route({
    method: 'GET',
    path: '/api/analytics/historical',
    tags: ['analytics'],
    summary: 'Retrieve historical analytics',
    description:
      'Retrieve historical analytics data graphed over a time range.\n\n### Time Range Formats:\n- **start**: Start date (e.g. `2024-01-01`). Required.\n- **end**: End date (e.g. `2024-01-31`). Defaults to current date if omitted.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      start: v.string(),
      end: v.optional(v.string()),
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsPastDay = os
  .route({
    method: 'GET',
    path: '/api/analytics/past_day',
    tags: ['analytics'],
    summary: 'Retrieve analytics for the past day',
    description:
      'Retrieve real-time hourly analytics statistics for the last 24 hours. Used for live graphs.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsReferrers = os
  .route({
    method: 'GET',
    path: '/api/analytics/referrers',
    tags: ['analytics'],
    summary: 'Retrieve referrer analytics',
    description: 'Retrieve traffic referring domains and URL source tracking metrics for articles.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsTopContributors = os
  .route({
    method: 'GET',
    path: '/api/analytics/top_contributors',
    tags: ['analytics'],
    summary: 'Retrieve top contributors analytics',
    description: 'Retrieve top organization contributors ordered by article engagement scores.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsFollowerEngagement = os
  .route({
    method: 'GET',
    path: '/api/analytics/follower_engagement',
    tags: ['analytics'],
    summary: 'Retrieve follower engagement analytics',
    description: 'Retrieve stats detailing new follower growth and engagement over time.',
    successDescription: 'successful',
  })
  .input(v.object({ start: v.optional(v.string()), end: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsDashboard = os
  .route({
    method: 'GET',
    path: '/api/analytics/dashboard',
    tags: ['analytics'],
    summary: 'Retrieve dashboard analytics bundle',
    description:
      'Retrieve a complete bundled metrics package (totals, history, top posts) for rendering dashboard landing pages.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAnalyticsHeatmap = os
  .route({
    method: 'GET',
    path: '/api/analytics/heatmap',
    tags: ['analytics'],
    summary: 'Retrieve heatmap activity',
    description:
      'Retrieve user activity heatmap metrics (commits, posts, reactions) grouped by weekdays and hours.',
    successDescription: 'successful',
  })
  .input(v.object({ end: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticles = os
  .route({
    method: 'GET',
    path: '/api/articles',
    tags: ['articles'],
    summary: 'Published articles',
    description:
      'This endpoint allows the client to retrieve a list of articles.\n\n"Articles" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\nBy default it will return featured, published articles ordered by descending popularity.\n\nIt supports pagination, each page will contain `30` articles by default.\n\n### Query Parameter Usage Tips:\n- **Filtering by Tags**:\n  - Use `tag` to filter articles containing a single exact tag (e.g. `tag=discuss`).\n  - Use `tags` to retrieve articles containing *any* of the comma-separated list of tags (e.g. `tags=javascript,css`).\n  - Use `tags_exclude` to filter out articles containing any of the comma-separated list of tags (e.g. `tags_exclude=node,java`).\n- **Filtering by User / Organization**:\n  - Use `username` to retrieve articles belonging to a specific User or Organization. Articles are returned in reverse chronological publication order.\n- **State Options**:\n  - Use `state=fresh` to fetch fresh articles.\n  - Use `state=rising` to fetch rising/trending articles.\n  - Combine `state=all` with `username` to fetch up to `1000` articles (both published and unpublished) from that user/organization in a single page.\n- **Top / Popularity**:\n  - Use `top=N` to return the most popular articles published in the last `N` days (e.g. `top=7` for top articles of the week, `top=30` for top of the month). This parameter can be combined with `tag` to find top articles in a specific niche.\n- **Collections**:\n  - Use `collection_id` to retrieve articles belonging to a specific collection/series, sorted chronologically.\n- **Pagination Limits**:\n  - Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`. Provide a valid `api-key` header to paginate deeper.',
    successDescription: 'A List of Articles',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      tag: v.optional(v.string()),
      tags: v.optional(v.string()),
      tags_exclude: v.optional(v.string()),
      username: v.optional(v.string()),
      state: v.optional(v.picklist(['fresh', 'rising', 'all'])),
      top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 730 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(730),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiArticles = os
  .route({
    method: 'POST',
    path: '/api/articles',
    tags: ['articles'],
    summary: 'Publish article',
    description:
      "This endpoint allows the client to create a new article.\n\n\"Articles\" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\n### Body Parameter Tips:\n- **title**: A compelling and descriptive title for the article.\n- **body_markdown**: The main text of the article in Markdown format. You can use standard Markdown as well as Forem-specific Liquid tags (e.g., `{% embed ... %}`). You can also include YAML front matter at the very beginning of the markdown to specify metadata such as tags, series, and cover image.\n- **published**: Set to `true` to immediately publish the article and make it visible in feeds. Set to `false` (default) to save it as a draft.\n- **tags**: An array of up to 4 tag strings, e.g. `['ruby', 'rails']`. Tags help categorize your post and improve discoverability.\n- **series**: Group articles together by specifying a series name. If the series does not exist, it will be created.\n- **main_image**: Absolute URL of the cover image for the article. Use `POST /api/images` to upload an image, or `POST /api/images/generate` to generate one, and get back a URL to use here or in `body_markdown`.\n- **canonical_url**: If this post was originally published elsewhere, specify the canonical URL to maintain SEO integrity.\n- **description**: A short summary of the article used for previews and SEO meta description.\n- **ai_disclosure_level**: AI tooling usage disclosure (`not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`). Omitting it records `not_disclosed`; an unrecognized value returns `422`. Ignored when the Forem has AI disclosure turned off.",
    successStatus: 201,
    successDescription: 'An Article',
  })
  .input(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesSearch = os
  .route({
    method: 'GET',
    path: '/api/articles/search',
    tags: ['articles'],
    summary: 'Search for articles',
    description:
      'This endpoint allows the client to search for articles.\n\n### Search Guidance:\n- **q**: The search query term. Matches against article titles, tags, and body content.\n- **top**: Restricts search results to articles published within the last `N` days.\n- **page** & **per_page**: Standard pagination support. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
    successDescription: 'A List of Articles',
  })
  .input(
    v.object({
      q: v.optional(v.string()),
      top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 730 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(730),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesLatest = os
  .route({
    method: 'GET',
    path: '/api/articles/latest',
    tags: ['articles'],
    summary: 'Published articles sorted by published date',
    description:
      'This endpoint allows the client to retrieve a list of articles ordered strictly by descending publication date.\n\n### Usage Tips:\n- Bypasses all Forem/DEV feed personalization and popularity algorithms.\n- Ideal for building RSS feeds, chronological timelines, or "latest posts" widgets.\n- Supports standard `page` and `per_page` query parameters. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
    successDescription: 'A List of Articles',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesId = os
  .route({
    method: 'GET',
    path: '/api/articles/{id}',
    tags: ['articles'],
    summary: 'Published article by id',
    description:
      'This endpoint allows the client to retrieve a single published article given its unique numerical `id`.\n\n### Integration Tip:\n- Returns the complete serialized article object including its HTML/markdown representation, tags, and author profile details.\n- To retrieve an article using its URL path structure instead of its numeric ID, use the `/api/articles/{username}/{slug}` endpoint.',
    successDescription: 'An Article',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiArticlesId = os
  .route({
    method: 'PUT',
    path: '/api/articles/{id}',
    tags: ['articles'],
    summary: 'Update an article by id',
    description:
      "This endpoint allows the client to update an existing article by its unique numerical `id`.\n\n### Authorization Constraints:\n- The API key provided must belong to the author of the article, an admin of the article's organization, or a site admin.\n- Edits by anyone other than the author are recorded in the audit log.\n- Returns `404` if the article does not exist or the API key's user may not edit it.\n- Supports updating individual fields such as `title`, `body_markdown`, `published`, `tags`, `ai_disclosure_level`, etc.\n- An unrecognized `ai_disclosure_level` returns `422` (allowed: `not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`).\n- Setting `published: false` on an already published article will revert it to draft status.",
    successDescription: 'An Article',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      article: v.optional(
        v.object({
          title: v.optional(v.string()),
          body_markdown: v.optional(v.string()),
          published: v.optional(v.boolean(), false),
          series: v.optional(v.nullable(v.string())),
          main_image: v.optional(v.nullable(v.string())),
          canonical_url: v.optional(v.nullable(v.string())),
          description: v.optional(v.string()),
          tags: v.optional(
            v.pipe(v.array(v.string()), v.description('Up to 4 tags, as an array of strings')),
          ),
          organization_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          ai_disclosure_level: v.optional(
            v.pipe(
              v.picklist(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']),
              v.description('Level of AI tooling usage disclosure'),
            ),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesUsernameSlug = os
  .route({
    method: 'GET',
    path: '/api/articles/{username}/{slug}',
    tags: ['articles'],
    summary: 'Published article by path',
    description:
      'This endpoint allows the client to retrieve a single published article given its `username` and `slug` (the URL-friendly path identifier).\n\n### Usage Tip:\n- Handy for resolving absolute Forem/DEV article URLs (e.g., `https://dev.to/username/slug`) into their corresponding API data models.',
    successDescription: 'An Article',
  })
  .input(v.object({ username: v.string(), slug: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMe = os
  .route({
    method: 'GET',
    path: '/api/articles/me',
    tags: ['articles', 'users'],
    summary: "User's articles",
    description:
      'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMePublished = os
  .route({
    method: 'GET',
    path: '/api/articles/me/published',
    tags: ['articles', 'users'],
    summary: "User's published articles",
    description:
      'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMeUnpublished = os
  .route({
    method: 'GET',
    path: '/api/articles/me/unpublished',
    tags: ['articles', 'users'],
    summary: "User's unpublished articles",
    description:
      'This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nUnpublished articles will be in reverse chronological creation order.\n\nIt will return unpublished articles with pagination. By default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMeAll = os
  .route({
    method: 'GET',
    path: '/api/articles/me/all',
    tags: ['articles', 'users'],
    summary: "User's all articles",
    description:
      'This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nIt will return both published and unpublished articles with pagination.\n\nUnpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.\n\nBy default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiArticlesIdUnpublish = os
  .route({
    method: 'PUT',
    path: '/api/articles/{id}/unpublish',
    tags: ['articles'],
    summary: 'Unpublish an article',
    description:
      "This endpoint allows the client to unpublish an article.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThe article will be unpublished and will no longer be visible to the public. It will remain\nin the database and will set back to draft status on the author's posts dashboard. Any\nnotifications associated with the article will be deleted. Any comments on the article\nwill remain.",
    successStatus: 204,
    successDescription: 'Article successfully unpublished',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      note: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesSemanticSearch = os
  .route({
    method: 'GET',
    path: '/api/articles/semantic_search',
    tags: ['articles'],
    summary: 'Perform a semantic fuzzy search on articles',
    description:
      "Allows authenticated clients to search articles using Forem's hybrid lexical (Algolia/database) and semantic embeddings search pipeline, with optional Jev shortlist re-ranking.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      q: v.string(),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      threshold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          title: v.string(),
          description: v.nullable(v.string()),
          cover_image: v.nullable(v.string()),
          slug: v.string(),
          path: v.string(),
          url: v.string(),
          comments_count: v.pipe(v.number(), v.integer()),
          public_reactions_count: v.pipe(v.number(), v.integer()),
          published_at: v.string(),
          distance: v.number(),
          similarity: v.number(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiArticlesPreview = os
  .route({
    method: 'POST',
    path: '/api/articles/preview',
    tags: ['articles'],
    summary: 'Preview an article',
    description:
      "This endpoint allows the client to preview an article's rendered HTML and parsed front matter without saving it to the database.",
    successDescription: 'Rendered Article Preview',
  })
  .input(ArticleSchema)
  .output(
    v.partial(
      v.object({
        processed_html: v.string(),
        body_html: v.string(),
        title: v.nullable(v.string()),
        description: v.nullable(v.string()),
        tags: v.nullable(v.array(v.string())),
        cover_image: v.nullable(v.string()),
        reading_time_minutes: v.pipe(v.number(), v.integer()),
        ai_disclosure_level: v.nullable(v.string()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSegments = os
  .route({
    method: 'GET',
    path: '/api/segments',
    tags: ['segments'],
    summary: 'Manually managed audience segments',
    description:
      'Retrieve a list of manually managed audience segments.\n\n### Audience Segments Overview:\n- Audience Segments are cohorts of users grouped together for targeting announcements, features, or promotional campaign banners (Billboards).\n- This endpoint lists manual cohorts created and maintained by site administrators.\n- Requires administrator privileges.\n\nThe endpoint supports pagination, and each page will contain `30` segments by default.',
    successDescription: 'A List of manually managed audience segments',
  })
  .input(
    v.object({
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(SegmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSegments = os
  .route({
    method: 'POST',
    path: '/api/segments',
    tags: ['segments'],
    summary: 'Create a manually managed audience segment',
    description:
      'Create a new manually managed audience segment.\n\n### Usage Guidance:\n- Used by administrators to define a new target cohort group.\n- Users can be added or removed in bulk later via segment member endpoints.',
    successStatus: 201,
    successDescription: 'A manually managed audience segment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSegmentsId = os
  .route({
    method: 'GET',
    path: '/api/segments/{id}',
    tags: ['segments'],
    summary: 'A manually managed audience segment',
    description:
      'Retrieve details of a single manually-managed audience segment specified by ID.\n\n### Integration Tip:\n- Includes segment type (`manual`), configuration, and metadata.\n- Automatic/system-generated segments cannot be queried or updated via this endpoint.',
    successDescription: 'The audience segment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSegmentsId = os
  .route({
    method: 'DELETE',
    path: '/api/segments/{id}',
    tags: ['segments'],
    summary: 'Delete a manually managed audience segment',
    description:
      'Delete an audience segment specified by ID.\n\n### Constraints:\n- Audience segments cannot be deleted if they are currently assigned to any active or pending Billboards.',
    successDescription: 'The deleted audience segment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSegmentsIdUsers = os
  .route({
    method: 'GET',
    path: '/api/segments/{id}/users',
    tags: ['segments'],
    summary: 'Users in a manually managed audience segment',
    description:
      'Retrieve a paginated list of users enrolled in the specified manual audience segment.\n\n### Pagination Guidance:\n- Supports standard `page` and `per_page` controls, returning 30 users per page by default.',
    successDescription: 'A List of users in the audience segment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSegmentsIdAddUsers = os
  .route({
    method: 'PUT',
    path: '/api/segments/{id}/add_users',
    tags: ['segments'],
    summary: 'Add users to a manually managed audience segment',
    description:
      'Add users in bulk to the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns a list of successes and failures. Successful additions include users already present in the segment.',
    successDescription: 'Result of adding the users to the segment.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      user_ids: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(10000))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSegmentsIdRemoveUsers = os
  .route({
    method: 'PUT',
    path: '/api/segments/{id}/remove_users',
    tags: ['segments'],
    summary: 'Remove users from a manually managed audience segment',
    description:
      'Remove users in bulk from the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns successes (users successfully removed) and failures (users who were not members of the segment).',
    successDescription: 'Result of removing the users to the segment.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      user_ids: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(10000))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBadgeAchievements = os
  .route({
    method: 'GET',
    path: '/api/badge_achievements',
    tags: ['badge_achievements'],
    summary: 'Retrieve all badge achievements',
    description:
      'Retrieve a list of all badge achievements (awarded badges) in the system. Requires administrator privileges.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(BadgeAchievementSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBadgeAchievements = os
  .route({
    method: 'POST',
    path: '/api/badge_achievements',
    tags: ['badge_achievements'],
    summary: 'Create a badge achievement',
    description:
      'Award a badge to a user. Requires administrator privileges.  Successful writes log `api_badge_achievement_create` with the actor and target ids in the admin API audit log.\n\n### Integration Tips:\n- **user_id**: The numeric ID of the user receiving the badge.\n- **badge_id**: The numeric ID of the badge being awarded.\n- **rewarding_context_message_markdown**: Optional personalized message shown in the notification or profile feed to explain why the user was awarded the badge.\n- **metadata**: Optional key/value data stored with the achievement for context.\n- If the badge cannot be awarded more than once and the user already holds it, the request is rejected with `409 Conflict`, and the conflicting `achievement_id` is included in the response. A `422` is returned for other request errors.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.partial(
      v.object({
        badge_achievement: v.object({
          user_id: v.pipe(v.number(), v.integer()),
          badge_id: v.pipe(v.number(), v.integer()),
          rewarding_context_message_markdown: v.optional(v.string()),
          include_default_description: v.optional(v.boolean()),
          metadata: v.optional(v.looseObject({})),
        }),
      }),
    ),
  )
  .output(BadgeAchievementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBadgeAchievementsId = os
  .route({
    method: 'GET',
    path: '/api/badge_achievements/{id}',
    tags: ['badge_achievements'],
    summary: "Retrieve a badge achievement's details",
    description: 'Retrieve details of a specific badge award/achievement by ID.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BadgeAchievementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBadgeAchievementsId = os
  .route({
    method: 'DELETE',
    path: '/api/badge_achievements/{id}',
    tags: ['badge_achievements'],
    summary: 'Delete a badge achievement',
    description:
      'Revoke a badge award by deleting the badge achievement. Requires administrator privileges.  Successful writes log `api_badge_achievement_destroy` with the actor and target ids in the admin API audit log.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBadges = os
  .route({
    method: 'GET',
    path: '/api/badges',
    tags: ['badges'],
    summary: 'Retrieve all badges',
    description:
      'Retrieve a list of all badges available on the platform.\n\n### Badges Overview:\n- Badges recognize achievements (e.g., "Top Writer", "Beloved Community Member", or anniversary milestones).\n- Publicly visible on user profiles.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(BadgeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBadges = os
  .route({
    method: 'POST',
    path: '/api/badges',
    tags: ['badges'],
    summary: 'Create a badge',
    description:
      'Create a new badge. Requires administrator privileges.  Successful writes log `api_badge_create` with the actor and target ids in the admin API audit log.\n\n### Body Parameter Guidelines:\n- **title**: Unique name for the badge.\n- **description**: Text explanation of the achievement.\n- **remote_badge_image_url**: Public URL to an image asset (PNG, GIF, or SVG) representing the badge icon.\n- **allow_multiple_awards**: Set to `true` if a user can earn the same badge multiple times (e.g. weekly challenges).',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.partial(
      v.object({
        badge: v.object({
          title: v.string(),
          description: v.string(),
          remote_badge_image_url: v.string(),
          credits_awarded: v.optional(v.pipe(v.number(), v.integer())),
          allow_multiple_awards: v.optional(v.boolean()),
        }),
      }),
    ),
  )
  .output(BadgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBadgesId = os
  .route({
    method: 'GET',
    path: '/api/badges/{id}',
    tags: ['badges'],
    summary: "Retrieve a badge's details",
    description: 'Retrieve details of a single badge by unique numeric ID.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BadgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiBadgesId = os
  .route({
    method: 'DELETE',
    path: '/api/badges/{id}',
    tags: ['badges'],
    summary: 'Delete a badge',
    description:
      'Delete a badge configuration from the system by ID. Requires administrator privileges.  Successful writes log `api_badge_destroy` with the actor and target ids in the admin API audit log.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiBadgesId = os
  .route({
    method: 'PATCH',
    path: '/api/badges/{id}',
    tags: ['badges'],
    summary: 'Update a badge',
    description:
      'Update badge details (title, description, credits awarded, etc.) by unique ID. Requires administrator privileges.  Successful writes log `api_badge_update` with the actor and target ids in the admin API audit log.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      badge: v.optional(
        v.partial(
          v.object({
            title: v.string(),
            description: v.string(),
            credits_awarded: v.pipe(v.number(), v.integer()),
            allow_multiple_awards: v.boolean(),
          }),
        ),
      ),
    }),
  )
  .output(BadgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBillboardCampaigns = os
  .route({
    method: 'GET',
    path: '/api/billboard_campaigns',
    tags: ['billboard_campaigns'],
    summary: 'Billboard campaigns',
    description:
      'Retrieve a paginated list of billboard campaigns. Requires Billboard admin privileges.',
    successDescription: 'successful',
  })
  .output(v.array(BillboardCampaignSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBillboardCampaigns = os
  .route({
    method: 'POST',
    path: '/api/billboard_campaigns',
    tags: ['billboard_campaigns'],
    summary: 'Create a billboard campaign',
    description:
      'Create a billboard campaign to group billboards under shared delivery caps, an optional end date,\n        and an automated `ideal_daily_impressions` titration target.',
    successStatus: 201,
    successDescription: 'A billboard campaign',
  })
  .input(BillboardCampaignSchema)
  .output(BillboardCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBillboardCampaignsId = os
  .route({
    method: 'GET',
    path: '/api/billboard_campaigns/{id}',
    tags: ['billboard_campaigns'],
    summary: 'A billboard campaign',
    description: 'Retrieve a single billboard campaign by ID. Requires Billboard admin privileges.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BillboardCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBillboardCampaignsId = os
  .route({
    method: 'PUT',
    path: '/api/billboard_campaigns/{id}',
    tags: ['billboard_campaigns'],
    summary: 'Update a billboard campaign',
    description:
      "Update a billboard campaign's name, caps, end date, or `ideal_daily_impressions` titration target.\n        Modifying a campaign that governs an approved or Event-owned billboard requires the `modify_approved`\n        Billboard sub-permission. Saving an already-expired `expires_at` or a cap already reached by the\n        campaign's billboards immediately unapproves all approved member billboards and purges affected caches.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.description('The campaign name (required)')),
      organization_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Optional organization that owns the campaign'),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Timestamp when the campaign expires and its billboards are taken down'),
        ),
      ),
      max_impressions_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Total impression cap across the campaign's billboards (0 means no cap)"),
        ),
      ),
      max_clicks_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Total click cap across the campaign's billboards (0 means no cap)"),
        ),
      ),
      ideal_daily_impressions: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Target daily impressions for automated 10-minute titration (0 disables pacing)',
          ),
        ),
      ),
      delivery_throttle_rate: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
          ),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(BillboardCampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBillboards = os
  .route({
    method: 'GET',
    path: '/api/billboards',
    tags: ['billboards'],
    summary: 'Billboards',
    description:
      'Retrieve a list of all billboards configured in the system.\n\n        ### Billboards Overview:\n        - Billboards are custom promotional ads, notification banners, or call-to-actions shown on the Forem website.\n        - Requires administrative privileges.\n        - Returned objects include layout code, scheduling parameters, geo-targeting configurations, and custom target audience segment associations.',
    successDescription: 'successful',
  })
  .output(v.array(BillboardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBillboards = os
  .route({
    method: 'POST',
    path: '/api/billboards',
    tags: ['billboards'],
    summary: 'Create a billboard',
    description:
      'Create a new billboard.  Successful writes log `api_billboard_create` with the actor and target ids in the admin API audit log.\n\n        ### Parameter Options & Tips:\n        - **body_markdown**: The HTML/Markdown advertisement copy.\n        - **placement_area**: Target region in layouts (e.g. `post_comments` below comments, `sidebar` in sidebars, `home_feed` between posts).\n        - **display_to**: Cohort target rules (e.g. `all` for everyone, `logged_in`, `guests`, or customized segments).\n        - **target_geolocations**: Comma-separated ISO codes for country/region targeting.\n        - **approved** & **published**: Set to `true` to activate billboard rotation instantly.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        request would approve or publish a billboard without the `approve` or `publish` sub-permission.',
    successStatus: 201,
    successDescription: 'A billboard',
  })
  .input(v.object({}))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBillboardsId = os
  .route({
    method: 'GET',
    path: '/api/billboards/{id}',
    tags: ['billboards'],
    summary: 'A billboard (by id)',
    description:
      'Retrieve full configurations of a single billboard by ID. Requires admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBillboardsId = os
  .route({
    method: 'PUT',
    path: '/api/billboards/{id}',
    tags: ['billboards'],
    summary: 'Update a billboard by ID',
    description:
      "Update an existing billboard's configurations.  Successful writes log `api_billboard_update` with the actor and target ids in the admin API audit log.\n\n        ### Integration Guidance:\n        - Allows changing placement area, geolocations, target segments, or text copy.\n        - Updating an active billboard takes effect instantly in the layout delivery cache.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        update would approve or publish the billboard, or change one that is already approved, without the\n        matching sub-permission (`approve`, `publish` or `modify_approved`). Unpublishing or unapproving a\n        billboard never needs a sub-permission.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiBillboardsIdUnpublish = os
  .route({
    method: 'PUT',
    path: '/api/billboards/{id}/unpublish',
    tags: ['billboards'],
    summary: 'Unpublish a billboard',
    description:
      'Remove a billboard from active rotation by unpublishing it.  Successful writes log `api_billboard_unpublish` with the actor and target ids in the admin API audit log.\n\n        ### Usage:\n        - Instantly disables display across all pages while keeping the configuration stored in the database for later reactivations or historical reporting.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBillboardsPreview = os
  .route({
    method: 'POST',
    path: '/api/billboards/preview',
    tags: ['billboards'],
    summary: 'Preview a billboard',
    description:
      "Render a billboard's Markdown/HTML copy into `processed_html` and `minimized_processed_html` without saving it.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      body_markdown: v.optional(
        v.pipe(v.string(), v.description('The text (in markdown or raw HTML) of the ad')),
      ),
      minimized_body_markdown: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional minimized markdown copy')),
      ),
      placement_area: v.optional(
        v.nullable(
          v.picklist([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'sidebar_right_second',
            'sidebar_right_third',
            'feed_first',
            'feed_second',
            'feed_third',
            'home_hero',
            'footer',
            'page_fixed_bottom',
            'post_fixed_bottom',
            'post_body_bottom',
            'post_body_bottom_secondary',
            'post_sidebar',
            'post_sidebar_secondary',
            'post_comments',
            'post_comments_secondary',
            'post_comments_mid',
            'digest_first',
            'digest_second',
            'external_feed',
            'agent_post',
            'agent_page',
          ]),
        ),
      ),
      render_mode: v.optional(v.picklist(['forem_markdown', 'raw']), 'forem_markdown'),
    }),
  )
  .output(
    v.partial(
      v.object({
        processed_html: v.nullable(v.string()),
        minimized_processed_html: v.nullable(v.string()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiComments = os
  .route({
    method: 'GET',
    path: '/api/comments',
    tags: ['comments'],
    summary: 'Comments',
    description:
      'This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.\n\n### Threaded Structure & Pagination Tips:\n- **Threaded Format**: Comments are returned as a tree structure (nested arrays of replies). Each top-level comment contains its nested child comments recursively.\n- **Query Constraints**: You must provide either `a_id` (Article ID) OR `p_id` (Podcast Episode ID) to fetch comments. Specifying both is not supported.\n- **Pagination**: When paginating, the `page` parameter filters the *top-level* comments only. All replies to those top-level comments are returned nested inline, regardless of page index.\n- If the `page` parameter is omitted, the response returns the full comment tree in a single payload.',
    successDescription: 'A List of Comments',
  })
  .input(
    v.object({
      page: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      a_id: v.optional(v.string()),
      p_id: v.optional(v.string()),
    }),
  )
  .output(v.array(CommentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCommentsId = os
  .route({
    method: 'GET',
    path: '/api/comments/{id}',
    tags: ['comments'],
    summary: 'Comment by id',
    description:
      'This endpoint allows the client to retrieve a specific comment and all of its nested descendant replies.\n\n### Integration Tip:\n- Handy for linking directly to a deep comment thread or loading individual comment replies on demand.',
    successDescription: 'A List of the Comments',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCommentsPreview = os
  .route({
    method: 'POST',
    path: '/api/comments/preview',
    tags: ['comments'],
    summary: 'Preview a comment',
    description:
      "This endpoint allows the client to preview a comment's rendered HTML from Markdown without saving it.",
    successDescription: 'Rendered Comment Preview',
  })
  .input(
    v.partial(
      v.object({
        body_markdown: v.pipe(v.string(), v.description('The comment body in Markdown format')),
      }),
    ),
  )
  .output(v.partial(v.object({ processed_html: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConcepts = os
  .route({
    method: 'GET',
    path: '/api/concepts',
    tags: ['concepts'],
    summary: 'Retrieve all accessible concepts',
    description:
      'Retrieve all accessible concepts in the system.\n\n### Concepts Overview:\n- Concepts are semantic tags generated automatically by analyzing article text using ML embeddings (`gemini-embedding-2`), rather than explicit user tags.\n- Primarily used for advanced semantic categorization, automated feeds, and interest mapping.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(ConceptSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConceptsId = os
  .route({
    method: 'GET',
    path: '/api/concepts/{id}',
    tags: ['concepts'],
    summary: 'Retrieve details of a concept',
    description:
      'Retrieve details, settings, and popularity metrics of a single concept by ID.\n\n### Integration Tip:\n- Includes the semantic description, similarity thresholds, parent concept mappings, and scores.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ConceptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiConceptsId = os
  .route({
    method: 'PATCH',
    path: '/api/concepts/{id}',
    tags: ['concepts'],
    summary: "Update a concept's metadata",
    description:
      "Update concept metadata such as description, similarity threshold, and custom score.\n\n### Parameter Guidelines:\n- **similarity_threshold**: Cosine distance threshold (range 0.0 to 1.0) determining how closely an article's embedding must align with the concept's anchor embedding to be classified under it.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      concept: v.optional(
        v.partial(
          v.object({
            score: v.number(),
            description: v.string(),
            similarity_threshold: v.number(),
          }),
        ),
      ),
    }),
  )
  .output(ConceptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConceptsIdArticles = os
  .route({
    method: 'GET',
    path: '/api/concepts/{id}/articles',
    tags: ['concepts'],
    summary: 'Retrieve articles mapped to a concept',
    description:
      'Retrieve articles classified under this concept.\n\n### Parameter Guidelines:\n- **sort**: Set to `score` to sort articles by article popularity score descending. If omitted or set to any other value, sorting defaults to cosine similarity (closest first) secondary sorted by article score.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminConcepts = os
  .route({
    method: 'GET',
    path: '/api/admin/concepts',
    tags: ['concepts', 'admin'],
    summary: 'Retrieve all concepts (Admin)',
    description:
      'Retrieve all concepts in the system including system and draft concepts. Admin credentials required.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(ConceptSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminConcepts = os
  .route({
    method: 'POST',
    path: '/api/admin/concepts',
    tags: ['concepts', 'admin'],
    summary: 'Create a concept (Admin)',
    description:
      'Create a new Concept.\n\n### Parameters:\n- **name**: Human readable label for the concept.\n- **description**: Detailed semantic definition used to generate the anchor embedding.\n- **similarity_threshold**: Target similarity threshold for categorizing articles under this concept.\n- **parent_id**: ID of parent concept, if establishing a hierarchy.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.partial(
      v.object({
        concept: v.object({
          name: v.string(),
          description: v.optional(v.string()),
          parent_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          similarity_threshold: v.optional(v.number()),
          score: v.optional(v.number()),
        }),
      }),
    ),
  )
  .output(ConceptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminConceptsId = os
  .route({
    method: 'GET',
    path: '/api/admin/concepts/{id}',
    tags: ['concepts', 'admin'],
    summary: 'Retrieve concept detail (Admin)',
    description: 'Retrieve full details of a specific concept by ID. Admin credentials required.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConceptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAdminConceptsId = os
  .route({
    method: 'DELETE',
    path: '/api/admin/concepts/{id}',
    tags: ['concepts', 'admin'],
    summary: 'Delete a concept (Admin)',
    description: 'Permanently delete a concept by ID. Admin credentials required.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAdminConceptsId = os
  .route({
    method: 'PATCH',
    path: '/api/admin/concepts/{id}',
    tags: ['concepts', 'admin'],
    summary: 'Update a concept (Admin)',
    description: 'Update concept properties. Admin credentials required.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      concept: v.optional(
        v.partial(
          v.object({
            name: v.string(),
            description: v.string(),
            parent_id: v.nullable(v.pipe(v.number(), v.integer())),
            similarity_threshold: v.number(),
            score: v.number(),
          }),
        ),
      ),
    }),
  )
  .output(ConceptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminConceptsIdTriggerLookback = os
  .route({
    method: 'POST',
    path: '/api/admin/concepts/{id}/trigger_lookback',
    tags: ['concepts', 'admin'],
    summary: 'Trigger concept lookback backfill (Admin)',
    description:
      'Trigger a background backfill worker to scan historical articles published in the last `N` days and evaluate them against this concept.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      days: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConceptsSearch = os
  .route({
    method: 'GET',
    path: '/api/concepts/search',
    tags: ['concepts'],
    summary: 'Perform a semantic fuzzy search on concepts',
    description:
      "Allows authenticated clients to search concepts using Forem's semantic embeddings database.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      q: v.string(),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      threshold: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          slug: v.string(),
          description: v.nullable(v.string()),
          parent_id: v.nullable(v.pipe(v.number(), v.integer())),
          score: v.number(),
          similarity_threshold: v.nullable(v.number()),
          created_at: v.string(),
          updated_at: v.string(),
          distance: v.number(),
          similarity: v.number(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEvents = os
  .route({
    method: 'GET',
    path: '/api/events',
    tags: ['events'],
    summary: 'Retrieve events',
    description:
      'Retrieve a list of events on the platform.\n\n### Query Parameters:\n- **type_of**: Filter events by their type (`live_stream`, `takeover`, `other`, `challenge`, `meetup`, `conference`).\n- **scope**: Set to `top_level` to exclude sub-events that belong to a parent event.\n- **members**: Set to `true` to expand `parent_events`, `sub_events`, and `schedule` metadata inline.\n- **parent_event_id**: Filter to sub-events belonging to a specific parent event ID.\n- **child_event_id**: Filter to parent events containing a specific child event ID.',
    successDescription: 'A list of events',
  })
  .input(
    v.object({
      type_of: v.optional(
        v.picklist(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
      ),
      scope: v.optional(v.literal('top_level')),
      members: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
      parent_event_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      child_event_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEvents = os
  .route({
    method: 'POST',
    path: '/api/events',
    tags: ['events'],
    summary: 'Create an event',
    description:
      'Create a new event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to link hierarchy relationships atomically.\n\nSuccessful writes log `api_event_create` with the actor and target ids in the admin API audit log.',
    successStatus: 201,
    successDescription: 'Event created',
  })
  .input(EventInputSchema)
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEventsId = os
  .route({
    method: 'GET',
    path: '/api/events/{id}',
    tags: ['events'],
    summary: 'Retrieve an event',
    description:
      'Retrieve a single event by ID with visible `parent_events`, `sub_events`, and `schedule`.',
    successDescription: 'The requested event',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiEventsId = os
  .route({
    method: 'DELETE',
    path: '/api/events/{id}',
    tags: ['events'],
    summary: 'Delete an event',
    description:
      'Delete an event. Requires administrator privileges.\n\nSuccessful writes log `api_event_destroy` with the actor and target ids in the admin API audit log.',
    successStatus: 204,
    successDescription: 'Event deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiEventsId = os
  .route({
    method: 'PATCH',
    path: '/api/events/{id}',
    tags: ['events'],
    summary: 'Update an event',
    description:
      'Update an existing event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to synchronize hierarchy relationships atomically.\n\nSuccessful writes log `api_event_update` with the actor and target ids in the admin API audit log.',
    successDescription: 'Event updated',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      event: v.object({
        title: v.string(),
        event_name_slug: v.string(),
        event_variation_slug: v.string(),
        description: v.optional(v.nullable(v.string())),
        body_markdown: v.optional(v.nullable(v.string())),
        full_details: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Full text dump of all event details.')),
        ),
        primary_stream_url: v.optional(v.nullable(v.string())),
        published: v.optional(v.boolean(), false),
        elevated: v.optional(v.boolean(), false),
        priority_elevation: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
          ),
        ),
        allow_articles: v.optional(v.boolean(), false),
        bg_color_hex: v.optional(v.nullable(v.string())),
        start_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        type_of: v.optional(
          v.picklist(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference']),
        ),
        organization_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        cover_image: v.optional(
          v.pipe(
            v.nullable(v.file()),
            v.description(
              'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
            ),
          ),
        ),
        banner_image: v.optional(
          v.pipe(
            v.nullable(v.file()),
            v.description('Wide page banner image upload (1600x320, 5:1; multipart/form-data).'),
          ),
        ),
        tag_list: v.optional(v.nullable(v.string())),
        parent_event_ids: v.optional(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        sub_event_ids: v.optional(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        sub_event_memberships: v.optional(
          v.array(
            v.object({
              child_event_id: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              position: v.optional(v.pipe(v.number(), v.integer())),
              role: v.optional(v.nullable(v.string())),
              featured: v.optional(v.boolean()),
            }),
          ),
        ),
        data: v.optional(v.nullable(v.object({}))),
      }),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEventsEventIdMemberships = os
  .route({
    method: 'GET',
    path: '/api/events/{event_id}/memberships',
    tags: ['events'],
    summary: 'Retrieve event hierarchy memberships and schedule',
    description:
      "Retrieve an event's parent events, sub-events, and live/upcoming/past schedule hero resolution.",
    successDescription: 'Event hierarchy memberships',
  })
  .input(
    v.object({
      event_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EventMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEventsEventIdMemberships = os
  .route({
    method: 'POST',
    path: '/api/events/{event_id}/memberships',
    tags: ['events'],
    summary: 'Attach a sub-event to a parent event',
    description:
      'Attach an existing event as a sub-event of the given parent event. Requires administrator privileges.\nEnforces self-reference, duplicate, cycle, and maximum depth safeguards.\n\nSuccessful writes log `api_event_membership_create` in the admin API audit log.',
    successStatus: 201,
    successDescription: 'Event membership created',
  })
  .input(
    v.object({
      event_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      event_membership: v.object({
        child_event_id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
            ),
          ),
        ),
        role: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        featured: v.optional(v.boolean(), false),
      }),
    }),
  )
  .output(EventMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiEventsEventIdMembershipsId = os
  .route({
    method: 'DELETE',
    path: '/api/events/{event_id}/memberships/{id}',
    tags: ['events'],
    summary: 'Detach a sub-event from a parent event',
    description:
      'Remove the membership link between a parent event and a sub-event without deleting either event. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_destroy` in the admin API audit log.',
    successStatus: 204,
    successDescription: 'Event membership deleted',
  })
  .input(
    v.object({
      event_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiEventsEventIdMembershipsId = os
  .route({
    method: 'PATCH',
    path: '/api/events/{event_id}/memberships/{id}',
    tags: ['events'],
    summary: 'Update a sub-event membership',
    description:
      'Update ordering, track/role label, or featured flag on a sub-event membership. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_update` in the admin API audit log.',
    successDescription: 'Event membership updated',
  })
  .input(
    v.object({
      event_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      event_membership: v.object({
        child_event_id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
            ),
          ),
        ),
        role: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        featured: v.optional(v.boolean(), false),
      }),
    }),
  )
  .output(EventMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiFeedbackMessagesId = os
  .route({
    method: 'PATCH',
    path: '/api/feedback_messages/{id}',
    tags: ['feedback_messages', 'admin'],
    summary: "Update a feedback message's status (Admin)",
    description:
      'Update the status of a user feedback message or report.\n\n### Feedback Messages Overview:\n- Feedback messages are submitted by users via support forms or content abuse reporting modals.\n- Requires Administrator privileges.\n- Used to track moderation/resolution workflows (e.g. marking a spam report as `Resolved`, `Spam`, or `Ignored`).',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      feedback_message: v.optional(v.object({ status: v.string() })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFollowsTags = os
  .route({
    method: 'GET',
    path: '/api/follows/tags',
    tags: ['followed_tags', 'tags'],
    summary: 'Followed Tags',
    description:
      "Retrieve the list of tags followed by the authenticated user.\n\n        ### Integration & Personalization Guidance:\n        - Requires authentication.\n        - Returns tags in ascending/popularity order based on user interactions.\n        - Useful for customizing the home feed interface, constructing personalized sidebar navigation, or displaying a user's customized topic preferences in a dashboard.",
    successDescription: 'A List of followed tags',
  })
  .output(v.array(FollowedTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFollowersUsers = os
  .route({
    method: 'GET',
    path: '/api/followers/users',
    tags: ['followers'],
    summary: 'Followers',
    description:
      'This endpoint allows the client to retrieve a list of the followers they have.\n\n        ### Integration & Pagination Guidance:\n        - "Followers" are other users registered on the platform who follow the authenticated user.\n        - Supports pagination, defaulting to 80 followers per page.\n        - The `sort` query parameter determines the sorting order based on when the follow relationship was established.',
    successDescription: 'A List of followers',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            type_of: v.pipe(v.string(), v.description('user_follower by default')),
            id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            user_id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description("The follower's user id"),
            ),
            name: v.pipe(v.string(), v.description("The follower's name")),
            path: v.pipe(v.string(), v.description("A path to the follower's profile")),
            profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
          }),
        ),
        v.description('A follower'),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFollows = os
  .route({
    method: 'POST',
    path: '/api/follows',
    tags: ['follows'],
    summary: 'Follow users or organizations',
    description:
      'Follow users or organizations in bulk on behalf of the authenticated user.\n\n### Bulk Update Behavior:\n- Accepts arrays of `user_ids` and `organization_ids` in the request body.\n- Performs follow actions for all provided identifiers.\n- Highly efficient for onboarding flows or importing social connections.',
    successDescription: 'successful',
  })
  .input(
    v.partial(
      v.object({
        user_ids: v.array(v.pipe(v.number(), v.integer())),
        organization_ids: v.array(v.pipe(v.number(), v.integer())),
      }),
    ),
  )
  .output(v.partial(v.object({ outcome: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthChecksApp = os
  .route({
    method: 'GET',
    path: '/api/health_checks/app',
    tags: ['health_checks'],
    summary: 'Check app health',
    description:
      'Basic application liveness check.\n\n### Usage Guidance:\n- Verifies that the Rails application process is running and responding to requests.\n- Does not check database or cache connectivity.\n- Typically used by load balancers, container orchestrators (like Kubernetes), or uptime checkers to verify container health.',
    successDescription: 'successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthChecksDatabase = os
  .route({
    method: 'GET',
    path: '/api/health_checks/database',
    tags: ['health_checks'],
    summary: 'Check database connection',
    description:
      'Database connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully query the primary PostgreSQL database.\n- Used to monitor database pool status and connection health.',
    successDescription: 'successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealthChecksCache = os
  .route({
    method: 'GET',
    path: '/api/health_checks/cache',
    tags: ['health_checks'],
    summary: 'Check cache connection',
    description:
      'Cache connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully ping the Redis cache instance.\n- Used to monitor cache and background worker queue connection health.',
    successDescription: 'successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiImages = os
  .route({
    method: 'POST',
    path: '/api/images',
    tags: ['images'],
    summary: 'upload an image',
    description:
      "Upload an image and get back a URL hosted by this Forem.\n\n### Using the URL:\n- Embed it in an article's `body_markdown`, e.g. `![A description](URL)`.\n- Set it as an article's cover image by passing it as `main_image` when creating or updating an article.\n\n### Limits:\n- One image per request, sent as `multipart/form-data` in the `image` field.\n- Allowed types: jpg, jpeg, jpe, gif, png, ico, bmp, dng, webp. Max 25MB.\n- Rate limited per user to a configurable number of uploads per configurable window (by default 10 per hour). Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.",
    successStatus: 201,
    successDescription: 'created',
  })
  .output(ImageUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiImagesGenerate = os
  .route({
    method: 'POST',
    path: '/api/images/generate',
    tags: ['images'],
    summary: 'generate an image with AI',
    description:
      "Generate an image from a text prompt and get back a URL hosted by this Forem.\n\nThe image follows this Forem's cover image style and, unless `aspect_ratio` is given, is sized for its cover images. Use the URL in `body_markdown` or as an article's `main_image`, just like an uploaded image.\n\n### Limits:\n- `prompt` is required and may be up to 1000 characters.\n- Rate limited per user to a configurable number of generations per configurable window (by default 3 per day). Every attempt counts, including failed ones. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.\n- Returns `503` if AI image generation is not configured on this Forem.",
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      prompt: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description('A description of the image to generate.'),
      ),
      aspect_ratio: v.optional(
        v.pipe(
          v.picklist(['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9']),
          v.description("Aspect ratio of the image. Defaults to this Forem's cover image shape."),
        ),
      ),
    }),
  )
  .output(ImageUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInstance = os
  .route({
    method: 'GET',
    path: '/api/instance',
    tags: ['instance'],
    summary: 'Retrieve instance configuration details',
    description:
      'Retrieve configuration details for the current Forem instance.\n\n### Instance Metadata:\n- Bypasses authentication.\n- Returns public Forem version, branding parameters, community guidelines references, and supported features configurations.',
    successDescription: 'successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OpenapiJson = os
  .route({
    method: 'GET',
    path: '/api/v1/openapi.json',
    tags: ['openapi'],
    summary: 'OpenAPI description',
    description:
      'Retrieve the machine-readable OpenAPI contract for this Forem instance.\n\nAutomated clients should use this document instead of inferring endpoint schemas from responses or errors.',
    successDescription: 'The OpenAPI description',
  })
  .output(v.object({ openapi: v.string(), info: v.object({}), paths: v.object({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsOrganizationIdArticleAnalytics = os
  .route({
    method: 'GET',
    path: '/api/organizations/{organization_id}/article_analytics',
    tags: ['analytics'],
    summary: 'Export article analytics for an organization',
    description:
      'Requires the org_article_analytics organization feature and active membership. Members and admins can export published organization posts with stored lifetime counters. This includes article identifiers, URLs, page views, public reactions and comments. Counters are eventual lifetime totals. updated_at describes the article and is not a cursor for metric changes. Results use the current subforem and ID order. Page size is capped at 100 and page depth at 1000. Pass start and end together (YYYY-MM-DD, UTC, inclusive, at most 90 days) to add a daily series to each article with page views, comments and reactions by category, including reading list saves (counts only). reactions.total includes saves, as in the historical analytics endpoint. Days without activity are returned with zero counts. Daily values come from eventual rollups, so recent days may still be revised. An article whose rollup has not been built yet returns zeros for every day even if it had activity, and its past days can change once the rollup is first populated. Independent posts that mention the organization are excluded. Responses are never cached.',
    successDescription: 'Organization article metrics',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        title: v.string(),
        path: v.string(),
        url: v.string(),
        user_id: v.pipe(v.number(), v.integer()),
        organization_id: v.pipe(v.number(), v.integer()),
        published_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        page_views_count: v.pipe(v.number(), v.integer()),
        public_reactions_count: v.pipe(v.number(), v.integer()),
        comments_count: v.pipe(v.number(), v.integer()),
        daily: v.optional(
          v.pipe(
            v.array(
              v.object({
                date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                page_views: v.pipe(v.number(), v.integer()),
                comments: v.pipe(v.number(), v.integer()),
                reactions: v.object({
                  total: v.pipe(v.number(), v.integer()),
                  like: v.pipe(v.number(), v.integer()),
                  readinglist: v.pipe(v.number(), v.integer()),
                  unicorn: v.pipe(v.number(), v.integer()),
                  exploding_head: v.pipe(v.number(), v.integer()),
                  raised_hands: v.pipe(v.number(), v.integer()),
                  fire: v.pipe(v.number(), v.integer()),
                }),
              }),
            ),
            v.description('Present only when start and end are given.'),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsOrganizationIdArticleReactions = os
  .route({
    method: 'GET',
    path: '/api/organizations/{organization_id}/article_reactions',
    tags: ['organizations'],
    summary: "List reactions on an organization's articles",
    description:
      "Requires the org_article_reactions organization feature and organization admin access. Lists public reactions on the organization's published articles in the current subforem, newest first (created_at, then id). Reading list saves and privileged moderation reactions are never included. Results reflect current reactions, not an event log: removed reactions and reactions from deleted users disappear. Page size is capped at 100 (blank or non-positive values use 30); pages past 1000 return an empty array. Responses are never cached.",
    successDescription: 'Article reactions',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.object({
        article_id: v.pipe(v.number(), v.integer()),
        category: v.string(),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        user: v.object({
          user_id: v.pipe(v.number(), v.integer()),
          username: v.string(),
          name: v.string(),
          github_username: v.nullable(v.string()),
          twitter_username: v.nullable(v.string()),
        }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsUsername = os
  .route({
    method: 'GET',
    path: '/api/organizations/{username}',
    tags: ['organizations'],
    summary: 'An organization (by username)',
    description:
      'Retrieve public profile information for a single organization by its username.\n\n### Integration Tip:\n- Bypasses authentication.\n- Returns details like Tech Stack, Tagline, Story, website URLs, and joined date.',
    successDescription: 'An Organization',
  })
  .input(v.object({ username: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsOrganizationIdOrUsernameUsers = os
  .route({
    method: 'GET',
    path: '/api/organizations/{organization_id_or_username}/users',
    tags: ['organizations', 'users'],
    summary: "Organization's users",
    description:
      "Retrieve a list of public user profiles associated with the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Ideal for displaying team member directory lists on organization/brand pages.",
    successDescription: "An Organization's users (with ID)",
  })
  .input(
    v.object({
      organization_id_or_username: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsOrganizationIdOrUsernameListings = os
  .route({
    method: 'GET',
    path: '/api/organizations/{organization_id_or_username}/listings',
    tags: ['organizations', 'listings'],
    summary: "Organization's listings",
    description:
      "This endpoint has been retired and always returns an empty array for an existing organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's numerical ID or its string username (slug).",
    successDescription: "An Organization's listings (with ID)",
  })
  .input(v.object({ organization_id_or_username: v.string() }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsOrganizationIdOrUsernameArticles = os
  .route({
    method: 'GET',
    path: '/api/organizations/{organization_id_or_username}/articles',
    tags: ['organizations', 'articles'],
    summary: "Organization's Articles",
    description:
      "Retrieve a list of articles published by the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Returns articles in reverse chronological publication order.\n- Ideal for populating an organization's custom blog feed or publication listing.",
    successDescription: "An Organization's Articles (with ID)",
  })
  .input(
    v.object({
      organization_id_or_username: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizations = os
  .route({
    method: 'GET',
    path: '/api/organizations',
    tags: ['organizations'],
    summary: 'Organizations',
    description:
      'This endpoint allows the client to retrieve a list of Dev organizations.\n\n  It supports pagination, each page will contain 10 tags by default.',
    successDescription: 'A list of all organizations',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(v.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrganizations = os
  .route({
    method: 'POST',
    path: '/api/organizations',
    tags: ['organizations'],
    summary: 'Create an Organization',
    description:
      'This endpoint allows the client to create an organization with the provided parameters.\n        It requires a token from a user with `admin` privileges.',
    successStatus: 201,
    successDescription: 'Successful',
  })
  .input(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsId = os
  .route({
    method: 'GET',
    path: '/api/organizations/{id}',
    tags: ['organizations'],
    summary: 'An organization (by id)',
    description: 'This endpoint allows the client to retrieve a single organization by their id',
    successDescription: 'An Organization',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOrganizationsId = os
  .route({
    method: 'PUT',
    path: '/api/organizations/{id}',
    tags: ['organizations'],
    summary: 'Update an organization by id',
    description: 'This endpoint allows the client to update an existing organization.',
    successDescription: 'An Organization',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      type_of: v.optional(v.string()),
      username: v.optional(v.string()),
      name: v.optional(v.string()),
      summary: v.optional(v.string()),
      twitter_username: v.optional(v.string()),
      github_username: v.optional(v.string()),
      url: v.optional(v.string()),
      location: v.optional(v.string()),
      joined_at: v.optional(v.string()),
      tech_stack: v.optional(v.string()),
      tag_line: v.optional(v.nullable(v.string())),
      story: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOrganizationsId = os
  .route({
    method: 'DELETE',
    path: '/api/organizations/{id}',
    tags: ['organizations'],
    summary: 'Delete an Organization by id',
    description: 'This endpoint allows the client to delete a single organization, specified by id',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPages = os
  .route({
    method: 'GET',
    path: '/api/pages',
    tags: ['pages'],
    summary: 'show details for all pages',
    description:
      'Retrieve details for all Page objects in the system.\n\n        ### Pages Overview:\n        - Pages are custom static or dynamic views hosted on the Forem instance.\n        - Publicly visible unless restricted; pages belonging to unpublished events require page or event admin authentication.\n        - Helpful for building custom menus, rendering site policies, or embedding custom forms.\n        - Embed-only HTML pages (`template: "embed_html"`) are never included in this listing.\n\n        ### Organization embed pages:\n        Pass `kind=embed` with `organization_id` to list that organization\'s embed-only HTML pages instead, ordered by creation and including `body_html`, so a client can compare content before updating. This requires authentication as a site page admin, or, when the organization pages feature is enabled for the organization, as one of its admins or a holder of the `Resource Admin: OrganizationPageManagement` role. Other callers receive `401`, and responses are sent with `Cache-Control: private, no-store`.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      organization_id: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64' }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      event_id: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64' }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      kind: v.optional(v.literal('embed')),
    }),
  )
  .output(v.array(PageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPages = os
  .route({
    method: 'POST',
    path: '/api/pages',
    tags: ['pages'],
    summary: 'pages',
    description:
      'Create a new custom page. Requires site administrative privileges, or organization admin privileges for the specified `organization_id` (when the organization pages feature is enabled). Holders of the `Resource Admin: OrganizationPageManagement` role can also create pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry.  Successful writes log `api_page_create` with the actor and target ids in the admin API audit log.\n\n        ### Body Parameter Guidelines:\n        - **title**: Heading displayed at the top of the page.\n        - **slug**: URL path identifier. Must be unique and URL-safe. For organization pages, scoped under `{org_slug}/{suffix}` (with the first page defaulting to `{org_slug}/readme`). For event pages, scoped under `events/{event_name_slug}/{event_variation_slug}/{suffix}` (with `.../readme` acting as the optional Showcase/README landing view).\n        - **body_markdown**: Content written in Markdown format.\n        - **body_json**: Optional JSON payload for API-consumed/structured data pages.\n        - **is_top_level_path**: Set to `true` to serve the page directly at the root (e.g. `/{slug}`) instead of under the default namespace `/page/{slug}`. Use with caution to avoid namespace collisions with core Forem paths.\n        - **template**: Layout styling options (`contained` or custom layouts). Organization Markdown pages always use `full_within_layout`; send `embed_html` to create an organization embed page (see below).\n        - **organization_id**: Optional ID of the organization this page belongs to.\n        - **event_id**: Optional ID of the event this page belongs to.\n        - **position**: Optional display order position for organization or event pages.\n        - **show_in_navigation**: Whether the page appears in organization or event tabs. Defaults to true. Only non-Showcase organization or event pages can set false. Hidden pages remain public at their URL and through the API.\n\n        ### Organization embed pages:\n        Send `template: "embed_html"` with `organization_id` to create an embed-only HTML page, served only inside sandboxed iframes through `{% embed %}`. The same callers who manage the organization\'s pages can create one, and site page admins must supply `organization_id` too.\n        - Only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used. The slug is always `{org_slug}/embed/{suffix}`, and either the suffix or the full slug is accepted.\n        - `body_html` is stored as is and never rendered as Markdown or Liquid. It must be at most 256 KB and stay within the HTML nesting depth and element count limits.\n        - An organization can have at most 50 embed pages.\n        - The template is fixed at creation: an embed page can never become a Markdown page, and a Markdown page can never become an embed page.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      title: v.optional(v.pipe(v.string(), v.description('Title of the page'))),
      slug: v.optional(
        v.pipe(
          v.string(),
          v.description('Used to link to this page in URLs, must be unique and URL-safe'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('For internal use, helps similar pages from one another')),
      ),
      body_markdown: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The text (in markdown) of the page (required unless the template is embed_html)',
          ),
        ),
      ),
      body_html: v.optional(
        v.pipe(
          v.string(),
          v.description('For embed_html organization pages, the HTML document (required for them)'),
        ),
      ),
      slug_suffix: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'For organization pages, the part of the slug after the organization prefix',
          ),
        ),
      ),
      body_json: v.optional(v.pipe(v.string(), v.description('For JSON pages, the JSON body'))),
      is_top_level_path: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          ),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the organization the page belongs to'),
        ),
      ),
      event_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the event the page belongs to'),
        ),
      ),
      position: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Display order position for organization pages'),
        ),
      ),
      show_in_navigation: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
        ),
      ),
      template: v.pipe(
        v.optional(
          v.picklist([
            'contained',
            'full_within_layout',
            'nav_bar_included',
            'json',
            'css',
            'txt',
            'embed_html',
          ]),
          'contained',
        ),
        v.description('Controls what kind of layout the page is rendered in'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPagesId = os
  .route({
    method: 'GET',
    path: '/api/pages/{id}',
    tags: ['pages'],
    summary: 'show details for a page',
    description:
      'Retrieve details for a single Page object specified by ID. Embed-only HTML pages (`template: "embed_html"`) return `404` unless the caller is authenticated and may manage the organization\'s pages (see `GET /api/pages` with `kind=embed`).',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPagesId = os
  .route({
    method: 'PUT',
    path: '/api/pages/{id}',
    tags: ['pages'],
    summary: 'update details for a page',
    description:
      "Update an existing page's details by ID. `show_in_navigation` controls organization tabs only. Hidden pages remain public at their URL and through the API. Only non-Showcase organization pages can set it to false. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. Holders of the `Resource Admin: OrganizationPageManagement` role can also update pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry. For embed-only HTML pages, only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used, the slug stays under `{org_slug}/embed/`, and changing `template` returns `422`; callers who cannot manage the organization's pages receive `404`.  Successful writes log `api_page_update` with the actor and target ids in the admin API audit log.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      title: v.pipe(v.string(), v.description('Title of the page')),
      slug: v.pipe(
        v.string(),
        v.description('Used to link to this page in URLs, must be unique and URL-safe'),
      ),
      description: v.pipe(
        v.string(),
        v.description('For internal use, helps similar pages from one another'),
      ),
      body_markdown: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The text (in markdown) of the ad (required)'),
        ),
      ),
      body_json: v.optional(
        v.pipe(v.nullable(v.string()), v.description('For JSON pages, the JSON body')),
      ),
      body_html: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Raw HTML. For embed_html organization pages, the sandboxed HTML document'),
        ),
      ),
      is_top_level_path: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          ),
        ),
      ),
      social_image: v.optional(v.nullable(v.object({}))),
      organization_id: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The ID of the organization the page belongs to, if any'),
        ),
      ),
      event_id: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The ID of the event the page belongs to, if any'),
        ),
      ),
      position: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Display order position for organization pages'),
        ),
      ),
      show_in_navigation: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
          ),
        ),
      ),
      template: v.pipe(
        v.optional(
          v.picklist([
            'contained',
            'full_within_layout',
            'nav_bar_included',
            'json',
            'css',
            'txt',
            'embed_html',
          ]),
          'contained',
        ),
        v.description('Controls what kind of layout the page is rendered in'),
      ),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPagesId = os
  .route({
    method: 'DELETE',
    path: '/api/pages/{id}',
    tags: ['pages'],
    summary: 'remove a page',
    description:
      'Delete a custom page from the system by ID, including organization embed-only HTML pages. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. The `Resource Admin: OrganizationPageManagement` role cannot delete pages.  Successful writes log `api_page_destroy` with the actor and target ids in the admin API audit log.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPagesPreview = os
  .route({
    method: 'POST',
    path: '/api/pages/preview',
    tags: ['pages'],
    summary: 'preview a page',
    description:
      "Render a page's Markdown (including organization Liquid tags when `organization_id` is supplied) into HTML without saving it. Requires site administrative privileges, or, for the supplied `organization_id` when the organization pages feature is enabled, organization admin privileges or the `Resource Admin: OrganizationPageManagement` role.",
    successDescription: 'successful',
  })
  .input(
    v.partial(
      v.object({
        body_markdown: v.pipe(v.string(), v.description('The text (in markdown) of the page')),
        body_html: v.pipe(
          v.nullable(v.string()),
          v.description('Raw HTML for site admin pages when body_markdown is omitted'),
        ),
        organization_id: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'The ID of the organization the page belongs to, if previewing an organization page',
          ),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ processed_html: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPodcastEpisodes = os
  .route({
    method: 'GET',
    path: '/api/podcast_episodes',
    tags: ['podcast_episodes'],
    summary: 'Podcast Episodes',
    description:
      'Retrieve a list of podcast episodes published on the platform.\n\n        ### Integration Guidance:\n        - Bypasses authentication (can be accessed publicly).\n        - Only returns active episodes belonging to published/reachable podcasts.\n        - Episodes are returned in reverse chronological order based on their publication date.\n        - The `username` query parameter is the unique slug of the podcast channel (e.g. `codenewbie`).\n\n        It supports pagination, each page will contain 30 episodes by default.',
    successDescription: 'A List of Podcast episodes filtered by username',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      username: v.optional(v.string()),
    }),
  )
  .output(v.array(PodcastEpisodeIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProfileImagesUsername = os
  .route({
    method: 'GET',
    path: '/api/profile_images/{username}',
    tags: ['profile images'],
    summary: 'A Users or organizations profile image',
    description:
      'Retrieve the profile image URL and configuration for a user or organization by username.\n\n        ### Integration Details:\n        - Bypasses authentication.\n        - Convenient for quickly displaying avatars/icons in comments lists, headers, or sidebar elements without requesting the full user profile model.',
    successDescription: 'An object containing profile image details',
  })
  .input(v.object({ username: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReactionsToggle = os
  .route({
    method: 'POST',
    path: '/api/reactions/toggle',
    tags: ['reactions'],
    summary: 'toggle reaction',
    description:
      'Toggle a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Toggle Logic:\n        - **First Request**: Creates a new reaction of the specified category on the reactable target.\n        - **Second Request (with same parameters)**: Deletes the existing reaction.\n        - Particularly useful for simple, interactive UI buttons like "Like", "Unicorn", or "Save" where clicking toggles the active state.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reactable_type: v.picklist(['Comment', 'Article', 'User']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReactions = os
  .route({
    method: 'POST',
    path: '/api/reactions',
    tags: ['reactions'],
    summary: 'create reaction',
    description:
      'Create a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Usage Details:\n        - Unlike the toggle endpoint, this endpoint is idempotent: multiple requests to react with the same category to the same target will return the existing reaction without deleting it.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reactable_type: v.picklist(['Comment', 'Article', 'User']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReadinglist = os
  .route({
    method: 'GET',
    path: '/api/readinglist',
    tags: ['readinglist'],
    summary: 'Readinglist',
    description:
      'Retrieve the list of articles saved to the authenticated user\'s reading list.\n\n        ### Integration Guidance:\n        - Requires authentication.\n        - Under the hood, this endpoint retrieves articles that the user has reacted to with the `"save"` reaction category.\n        - Supports pagination, defaulting to 30 articles per page.\n        - Returned objects conform to the standard `ArticleIndex` schema.',
    successDescription: 'A list of articles in the users readinglist',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRecommendedArticlesLists = os
  .route({
    method: 'GET',
    path: '/api/recommended_articles_lists',
    tags: ['recommended_articles_lists'],
    summary: 'Retrieve all recommended articles lists',
    description:
      'Retrieve a list of all recommended articles lists configured in the system.\n\n### Overview:\n- Recommended Articles Lists are curated selections of articles pinned or recommended in layout regions (e.g. `main_feed` or `sidebar`).\n- Supports search by list name and standard query pagination.\n- Requires Administrator privileges.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(v.array(RecommendedArticlesListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRecommendedArticlesLists = os
  .route({
    method: 'POST',
    path: '/api/recommended_articles_lists',
    tags: ['recommended_articles_lists'],
    summary: 'Create or update a recommended articles list',
    description:
      'Create a new recommended articles list or update an existing one. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **name**: Curated list title or label (e.g. "Editor\'s Choice").\n- **placement_area**: Target UI layout region (e.g. `main_feed`, `sidebar_top`, `onboarding`).\n- **expires_at**: ISO 8601 timestamp after which the list recommendation automatically expires.\n- **user_id**: Owner/curator numeric user ID.\n- **article_ids**: Staged array of numeric article IDs to include in the recommendation sequence.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      placement_area: v.string(),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user_id: v.pipe(v.number(), v.integer()),
      article_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(RecommendedArticlesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRecommendedArticlesListsId = os
  .route({
    method: 'GET',
    path: '/api/recommended_articles_lists/{id}',
    tags: ['recommended_articles_lists'],
    summary: 'Retrieve details of a recommended articles list',
    description:
      'Retrieve full details and nested article lists for a specific recommended articles list by ID. Requires Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RecommendedArticlesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiRecommendedArticlesListsId = os
  .route({
    method: 'PATCH',
    path: '/api/recommended_articles_lists/{id}',
    tags: ['recommended_articles_lists'],
    summary: 'Update a recommended articles list',
    description: 'Update an existing recommended articles list by ID. Requires Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.string()),
      placement_area: v.optional(v.string()),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user_id: v.optional(v.pipe(v.number(), v.integer())),
      article_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(RecommendedArticlesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRelatedArticles = os
  .route({
    method: 'GET',
    path: '/api/related_articles',
    tags: ['articles'],
    summary: 'Discover public community articles',
    description:
      'Requires active membership and the org_related_articles feature for organization_id. Query supports up to five comma-separated alternative names and date bounds. In keyword matching, a name of several words matches those words next to each other; hybrid semantic candidates are not phrase-filtered and need not contain the phrase. Page size is capped at 100, page at 1000. Keyword mode sorts newest first unless sort=relevance. Each result carries discovery_rank, a relevance score comparable within one response but not across responses. Hybrid mode fuses at most 100 keyword and 100 semantic candidates using reciprocal rank fusion; it is not an exhaustive export. Semantic candidates require cosine distance <= 0.4. Query embeddings are cached for one hour. Missing vectors remain eligible for keyword matches; provider failures fall back to keyword. X-Discovery-Mode reports the effective mode; hybrid also returns X-Discovery-Candidate-Limit: 200 and X-Discovery-Exhaustive: false. discovery_match identifies keyword/semantic sources. Visibility, community, score and publication-date filters apply before candidate limits. Keyword matches include author/org metadata and are not literal body-mention counts.',
    successDescription: 'Public articles',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      mode: v.optional(v.optional(v.picklist(['keyword', 'hybrid']), 'keyword')),
      q: v.pipe(v.string(), v.maxCodePoints(500)),
      sort: v.optional(v.optional(v.picklist(['recent', 'relevance']), 'recent')),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.intersect([
        ArticleIndexSchema,
        v.object({
          discovery_match: v.array(v.picklist(['keyword', 'semantic'])),
          discovery_rank: v.optional(
            v.pipe(
              v.number(),
              v.description('Relevance score, comparable within one response only.'),
            ),
          ),
        }),
      ]),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminRequestRedirects = os
  .route({
    method: 'GET',
    path: '/api/admin/request_redirects',
    tags: ['request_redirects', 'admin'],
    summary: 'Retrieve all request redirects (Admin)',
    description:
      'Retrieve a list of all request redirects configured on the platform.\n\n### Redirects Overview:\n- Redirects map incoming HTTP request paths or domains to specific target destination URLs (301 or 302 redirects).\n- Primarily used for managing vanity URLs, legacy path support, or domain migrations.\n- Requires Administrator privileges.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(RequestRedirectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminRequestRedirects = os
  .route({
    method: 'POST',
    path: '/api/admin/request_redirects',
    tags: ['request_redirects', 'admin'],
    summary: 'Create a request redirect (Admin)',
    description:
      'Create a new request redirect route. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **original_url**: The source path (e.g. `/old-page`) to intercept.\n- **destination_url**: The target destination (e.g. `https://myforem.com/new-page`) to redirect users to.\n- **request_domain**: The domain scope (e.g. `dev.to`) where this redirect rule applies.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.partial(
      v.object({
        request_redirect: v.object({
          original_url: v.string(),
          destination_url: v.string(),
          request_domain: v.string(),
        }),
      }),
    ),
  )
  .output(RequestRedirectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminRequestRedirectsId = os
  .route({
    method: 'GET',
    path: '/api/admin/request_redirects/{id}',
    tags: ['request_redirects', 'admin'],
    summary: "Retrieve a request redirect's details (Admin)",
    description:
      'Retrieve details of a single request redirect route by ID. Requires Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RequestRedirectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAdminRequestRedirectsId = os
  .route({
    method: 'DELETE',
    path: '/api/admin/request_redirects/{id}',
    tags: ['request_redirects', 'admin'],
    summary: 'Delete a request redirect (Admin)',
    description:
      'Delete a request redirect route, disabling the routing intercept immediately. Requires Admin credentials.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAdminRequestRedirectsId = os
  .route({
    method: 'PATCH',
    path: '/api/admin/request_redirects/{id}',
    tags: ['request_redirects', 'admin'],
    summary: 'Update a request redirect (Admin)',
    description:
      'Update details (paths or domain scope) of an existing redirect route by ID. Requires Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      request_redirect: v.optional(
        v.partial(
          v.object({
            original_url: v.string(),
            destination_url: v.string(),
            request_domain: v.string(),
          }),
        ),
      ),
    }),
  )
  .output(RequestRedirectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSubforems = os
  .route({
    method: 'GET',
    path: '/api/subforems',
    tags: ['subforems'],
    summary: 'Retrieve all discoverable subforems',
    description:
      'Retrieve a list of all discoverable subforems/communities.\n\n### Subforems Overview:\n- Subforems represent distinct sub-communities or specialized sections hosted within the Forem instance.\n- Bypasses authentication (can be accessed publicly).\n- Returns list of names, slugs, color schemes, and target interests.',
    successDescription: 'successful',
  })
  .output(v.array(SubforemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSurveys = os
  .route({
    method: 'GET',
    path: '/api/surveys',
    tags: ['surveys'],
    summary: 'List surveys',
    description:
      'Retrieve a list of surveys configured on the platform.\n\n### Surveys Overview:\n- Surveys are admin-defined questionnaires consisting of multiple choice or text polls.\n- Requires Administrator authorization.\n- Supports standard pagination controls and active status filtering.',
    successDescription: 'A list of surveys',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      active: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .output(v.array(SurveySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSurveys = os
  .route({
    method: 'POST',
    path: '/api/surveys',
    tags: ['surveys'],
    summary: 'Create a survey',
    description:
      'Create a new survey with optional nested polls and poll options. Requires Administrator privileges.',
    successStatus: 201,
  })
  .input(SurveyInputSchema)
  .output(SurveyWithPollsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSurveysIdOrSlug = os
  .route({
    method: 'GET',
    path: '/api/surveys/{id_or_slug}',
    tags: ['surveys'],
    summary: 'A survey with polls',
    description:
      'Retrieve a single survey (by ID or slug) with its nested structure.\n\n### Nested Format Details:\n- Returns the target Survey object including all associated Polls, multiple choice options, and configuration states.\n- Requires Administrator authorization.',
    successDescription: 'A survey with nested polls and options',
  })
  .input(v.object({ id_or_slug: v.string() }))
  .output(SurveyWithPollsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSurveysIdOrSlug = os
  .route({
    method: 'DELETE',
    path: '/api/surveys/{id_or_slug}',
    tags: ['surveys'],
    summary: 'Delete a survey',
    description: 'Delete an existing survey. Requires Administrator privileges.',
    successStatus: 204,
  })
  .input(v.object({ id_or_slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiSurveysIdOrSlug = os
  .route({
    method: 'PATCH',
    path: '/api/surveys/{id_or_slug}',
    tags: ['surveys'],
    summary: 'Update a survey',
    description:
      'Update an existing survey, including its polls and options. Requires Administrator privileges.',
    successDescription: 'Successful',
  })
  .input(
    v.object({
      id_or_slug: v.string(),
      survey: v.partial(
        v.object({
          title: v.pipe(v.string(), v.description('Title of the survey')),
          survey_type_of: v.pipe(
            v.picklist(['community_pulse', 'industry', 'fun', 'beta_testing']),
            v.description('Survey category'),
          ),
          type_of: v.pipe(
            v.picklist(['community_pulse', 'industry', 'fun', 'beta_testing']),
            v.description('Survey category (alias of survey_type_of)'),
          ),
          active: v.pipe(v.boolean(), v.description('Whether the survey is active')),
          display_title: v.pipe(
            v.boolean(),
            v.description('Whether to show the title to respondents'),
          ),
          allow_resubmission: v.pipe(
            v.boolean(),
            v.description('Whether users can submit multiple times'),
          ),
          daily_email_distributions: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Daily email distributions count'),
          ),
          extra_email_context_paragraph: v.pipe(
            v.nullable(v.string()),
            v.description('Optional context paragraph for emails'),
          ),
          target_response_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Target response count'),
          ),
          target_completion_date: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Target completion date in the future'),
          ),
          polls: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('ID of the poll to update, omit for new polls'),
                ),
                prompt_markdown: v.pipe(v.string(), v.description('Question text in markdown')),
                poll_type_of: v.pipe(
                  v.picklist(['single_choice', 'multiple_choice', 'scale', 'text_input']),
                  v.description('Poll type'),
                ),
                type_of: v.pipe(
                  v.picklist(['single_choice', 'multiple_choice', 'scale', 'text_input']),
                  v.description('Poll type (alias of poll_type_of)'),
                ),
                position: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Display order within survey'),
                ),
                scale_min: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Minimum value for scale polls'),
                ),
                scale_max: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Maximum value for scale polls'),
                ),
                _destroy: v.pipe(v.boolean(), v.description('Set to true to destroy this poll')),
                poll_options: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('ID of the option to update, omit for new options'),
                      ),
                      markdown: v.pipe(v.string(), v.description('Option markdown text')),
                      supplementary_text: v.pipe(
                        v.string(),
                        v.description('Optional supplementary text'),
                      ),
                      position: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('Display order within poll'),
                      ),
                      _destroy: v.pipe(
                        v.boolean(),
                        v.description('Set to true to destroy this option'),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  )
  .output(SurveyWithPollsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSurveysIdOrSlugPollVotes = os
  .route({
    method: 'GET',
    path: '/api/surveys/{id_or_slug}/poll_votes',
    tags: ['surveys'],
    summary: 'Survey poll votes',
    description:
      'Retrieve multiple-choice poll votes for a specific survey.\n\n### Cursor Pagination Tip:\n- Uses cursor-based pagination to safely stream high volumes of voting records.\n- Specify the `after` query parameter with the last retrieved record ID to get the next page.\n- Requires Administrator authorization.',
    successDescription: 'Poll votes',
  })
  .input(
    v.object({
      id_or_slug: v.string(),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(PollVoteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSurveysIdOrSlugPollTextResponses = os
  .route({
    method: 'GET',
    path: '/api/surveys/{id_or_slug}/poll_text_responses',
    tags: ['surveys'],
    summary: 'Survey poll text responses',
    description:
      'Retrieve free-text poll responses for a specific survey.\n\n### Integration & Cursor Tip:\n- Fetches written user answers for text-input questions.\n- Uses cursor-based pagination (`after` query param) to stream responses.\n- Requires Administrator authorization.',
    successDescription: 'Poll text responses',
  })
  .input(
    v.object({
      id_or_slug: v.string(),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(PollTextResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({
    method: 'GET',
    path: '/api/tags',
    tags: ['tags'],
    summary: 'Tags',
    description:
      'Retrieve a list of tags used on the platform, ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Ordered by overall popularity/usage metrics on the platform.\n- Useful for autocomplete inputs in article editors and tag selection screens in settings.\n- Supports global navigation and explore lists.\n- Pass `name` to look up one tag by its exact name, for example to find its ID.\n  The lookup also finds tags that are not supported.\n\nIt supports pagination, each page will contain 10 tags by default.',
    successDescription: 'A List of all tags',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(v.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTags = os
  .route({
    method: 'POST',
    path: '/api/tags',
    tags: ['tags'],
    summary: 'Create a tag',
    description:
      "Create a tag before it appears on an article.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful creation writes an admin API audit entry.\nAccepts a required alphanumeric name of at most 30 characters, plus the optional fields accepted by tag update.\nReturns the same fields as tag update.  A duplicate name returns 422 with an error and the existing tag's id, without changing that tag.",
    successStatus: 201,
    successDescription: 'The created tag',
  })
  .input(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(30)),
        v.metadata({ examples: ['javascript'] }),
      ),
      pretty_name: v.optional(v.nullable(v.string())),
      short_summary: v.optional(v.nullable(v.string())),
      wiki_body_markdown: v.optional(v.nullable(v.string())),
      supported: v.optional(v.boolean()),
      bg_color_hex: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#1E90FF'] })),
      ),
      text_color_hex: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#FFFFFF'] })),
      ),
      context_note_instructions: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ExtendedTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsSupported = os
  .route({
    method: 'GET',
    path: '/api/tags/supported',
    tags: ['tags'],
    summary: 'Supported tags',
    description:
      "Retrieve every tag supported on the platform (or current subforem), ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Not paginated: returns the complete list of supported tags in a single response.\n- Edge cached; changes to a tag's supported status are purged from the cache automatically.",
    successDescription: 'A List of all supported tags',
  })
  .output(v.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTagsId = os
  .route({
    method: 'PUT',
    path: '/api/tags/{id}',
    tags: ['tags'],
    summary: 'Update a tag',
    description:
      "Update a tag's display details and wiki by ID.\n\nRequires an API key that belongs to a super admin, an admin, or a user with the `single_resource_admin` role on Tag. Each update is written to the admin API audit log.\n\n### Body Parameter Guidelines:\n- All fields are optional; only the fields you send are changed.\n- **pretty_name**: Display name for the tag, e.g. `JavaScript` for `javascript`.\n- **short_summary**: Short description shown with the tag.\n- **wiki_body_markdown**: Markdown body of the tag's wiki.\n- **supported**: Whether the tag is supported on the platform.\n- **bg_color_hex** / **text_color_hex**: Tag colors as hexadecimal values, e.g. `#1E90FF`.\n- **context_note_instructions**: Instructions shown to people who add a context note to a post with this tag.\n\nThe tag's `name` cannot be changed. The response has the fields of an item in `GET /api/tags` plus every editable field, so callers can confirm the edit.",
    successDescription: 'The updated tag',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
      pretty_name: v.optional(v.nullable(v.string())),
      short_summary: v.optional(v.nullable(v.string())),
      wiki_body_markdown: v.optional(v.nullable(v.string())),
      supported: v.optional(v.boolean()),
      bg_color_hex: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#1E90FF'] })),
      ),
      text_color_hex: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['#FFFFFF'] })),
      ),
      context_note_instructions: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ExtendedTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTagsIdModerators = os
  .route({
    method: 'POST',
    path: '/api/tags/{id}/moderators',
    tags: ['tags'],
    summary: 'Add a tag moderator',
    description:
      'Make a user a moderator of a tag, with the same effects as adding them on the admin tag page: the tag moderator role, the trusted role, tag moderator newsletter emails, a confirmation email, and the tag marked as supported.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is already a moderator of the tag.',
    successStatus: 201,
    successDescription: 'The moderator was added',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ben'] }))),
    }),
  )
  .output(
    v.object({
      tag_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tag_name: v.string(),
      user_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTagsIdModerators = os
  .route({
    method: 'DELETE',
    path: '/api/tags/{id}/moderators',
    tags: ['tags'],
    summary: 'Remove a tag moderator',
    description:
      "Remove a user's moderator role on a tag, with the same effects as removing them on the admin tag page.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is not a moderator of the tag.",
    successDescription: 'The moderator was removed',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ben'] }))),
    }),
  )
  .output(
    v.object({
      tag_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tag_name: v.string(),
      user_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      username: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTrends = os
  .route({
    method: 'GET',
    path: '/api/trends',
    tags: ['trends'],
    summary: 'Trends',
    description:
      'Retrieve a list of active trends.\n\n### Trends Overview & Score Calculation:\n- Trends represent hot topics or semantic themes currently being heavily discussed in the community.\n- They are computed by clustering semantic concept embeddings of recently published articles.\n- The `score` reflects the volume and engagement (views, comments, reactions) of articles associated with the trend.\n- Returned trends are ordered by score and recency.\n- Publicly accessible without authentication.\n\nIt supports pagination, each page will contain 10 trends by default.',
    successDescription: 'A List of Trends',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(v.array(TrendSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTrendsIdOrSlug = os
  .route({
    method: 'GET',
    path: '/api/trends/{id_or_slug}',
    tags: ['trends'],
    summary: 'A Trend',
    description:
      'Retrieve details of a single trend using either its numeric ID or unique slug.\n\n### Usage Guidance:\n- Useful for loading details of a trending topic (description, score, and slug details) to render header sections on trending tag or topic pages.',
    successDescription: 'A Trend',
  })
  .input(v.object({ id_or_slug: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTrendsTrendIdOrSlugArticles = os
  .route({
    method: 'GET',
    path: '/api/trends/{trend_id_or_slug}/articles',
    tags: ['trends'],
    summary: 'Articles in a Trend',
    description:
      "Retrieve a list of published articles belonging to a trend.\n\n### Article Ordering & Proximity:\n- Articles are mapped to trends based on their embedding distance to the trend's centroid.\n- Returned articles are ordered by proximity/similarity (distance) first (most relevant posts first), and then by overall article engagement score.\n- Supports pagination, each page will contain 10 articles by default.",
    successDescription: 'A List of Articles in the Trend',
  })
  .input(
    v.object({
      trend_id_or_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdSuspend = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/suspend',
    tags: ['users'],
    summary: 'Suspend a User',
    description:
      "Suspend a user's account.\n\n### Suspension Details:\n- The user associated with the API key must have an `admin` or `moderator` role.\n- Assigns the `suspended` role to the user, preventing them from posting new content (articles or comments) while suspended.\n- Existing content is not deleted.\n- Suspended users are not notified in the UI; if you want them to know, you must notify them explicitly.",
    successStatus: 204,
    successDescription: 'User successfully unpublished',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdLimited = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/limited',
    tags: ['users'],
    summary: 'Add limited role for a User',
    description:
      "Limit a user's account permissions.\n\n### Limited Details:\n- Requires `admin` or `moderator` privileges.\n- Assigns the `limited` role, which rate-limits notifications generated by their actions (such as publishing new posts or comments).\n- Does not restrict content creation or delete content.",
    successStatus: 204,
    successDescription: 'User successfully limited',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersIdLimited = os
  .route({
    method: 'DELETE',
    path: '/api/users/{id}/limited',
    tags: ['users'],
    summary: 'Remove limited for a User',
    description:
      'Remove the limited role, restoring the user to general privileges. Requires `admin` or `moderator` role.',
    successStatus: 204,
    successDescription: 'User successfully un-limited',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdSpam = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/spam',
    tags: ['users'],
    summary: 'Add spam role for a User',
    description:
      'Flag a user as spammer.\n\n### Spam Role Details:\n- Requires `admin` or `moderator` privileges.\n- Stops the user from creating new posts or comments, acting as a shadowban or block on activity.\n- Existing content remains but is hidden from search/feeds.',
    successStatus: 204,
    successDescription: 'Spam role assigned to the user successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersIdSpam = os
  .route({
    method: 'DELETE',
    path: '/api/users/{id}/spam',
    tags: ['users'],
    summary: 'Remove spam role from a User',
    description:
      'Unflag a user as spammer, restoring general permissions. Requires `admin` or `moderator` role.',
    successStatus: 204,
    successDescription: 'Successfully removed the spam role from a user',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdTrusted = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/trusted',
    tags: ['users'],
    summary: 'Add trusted role for a User',
    description:
      'Assign the trusted role to a user.\n\n### Trusted Role Details:\n- Requires `admin` or `moderator` privileges.\n- Trusted users gain privileges like casting flag votes on inappropriate content or participating in priority review queues.\n- Triggers a system notification and an email to the user.',
    successStatus: 204,
    successDescription: 'Trusted role assigned to the user successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersIdTrusted = os
  .route({
    method: 'DELETE',
    path: '/api/users/{id}/trusted',
    tags: ['users'],
    summary: 'Remove trusted role from a User',
    description:
      'Revoke the trusted role, returning the user to general status. Requires `admin` or `moderator` role.',
    successStatus: 204,
    successDescription: 'Successfully removed the trusted role from a user',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdBaseSubscriber = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/base_subscriber',
    tags: ['users'],
    summary: 'Add base_subscriber role for a User',
    description:
      'Assign the base_subscriber role to a user.\n\n### Base Subscriber Details:\n- Requires an admin role or the `super_moderator` role.\n- Uses the same path as granting "Base Subscriber" in the admin UI: adds the role, adds a note to the user, and sends the user the base subscriber email.\n- Idempotent: if the user already has the role, nothing changes (no note, no email) and the response is still 204.',
    successStatus: 204,
    successDescription: 'base_subscriber role assigned to the user successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersIdBaseSubscriber = os
  .route({
    method: 'DELETE',
    path: '/api/users/{id}/base_subscriber',
    tags: ['users'],
    summary: 'Remove base_subscriber role from a User',
    description:
      'Remove the base_subscriber role from a user. Other roles are not changed. Requires an admin role or the `super_moderator` role.',
    successStatus: 204,
    successDescription: 'Successfully removed the base_subscriber role from a user',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersMe = os
  .route({
    method: 'GET',
    path: '/api/users/me',
    tags: ['users'],
    summary: 'The authenticated user',
    description:
      'Returned only for delegated Bearer tokens, on any Bearer-capable endpoint, when the configured JWKS endpoint cannot be reached or returns an unusable key set and no cached keys remain. Invalid tokens are 401, never 503.',
    successDescription: 'successful',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersId = os
  .route({
    method: 'GET',
    path: '/api/users/{id}',
    tags: ['users'],
    summary: 'A User',
    description:
      "This endpoint allows the client to retrieve a single user, either by id or by the user's username.\n\n### Path Parameter Options:\n- **id**: Can be either the user's unique numerical ID (e.g. `123`) OR the user's string username (e.g. `ben`).\n- Note that the returned user object schema (`ExtendedUser`) includes extended profile statistics and social link details.",
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersSearch = os
  .route({
    method: 'GET',
    path: '/api/users/search',
    tags: ['users'],
    summary: 'Search for users',
    description:
      'Search for a user by email address.\n\n### Permissions & Context:\n- Requires administrative privileges (`api-key` of an administrator).\n- Used to verify account existence or map email addresses to platform usernames.',
    successDescription: 'successful',
  })
  .input(v.object({ email: v.string() }))
  .output(ExtendedUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdUnpublish = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/unpublish',
    tags: ['users'],
    summary: "Unpublish a User's Articles and Comments",
    description:
      'This endpoint allows the client to unpublish all of the articles and comments created by a user.\n\n### Administrative Action:\n- Requires the authenticated user to be an Administrator.\n- This is a destructive administrative action that immediately unpublishes all posts/comments from public feeds.\n- Ideal for handling spam accounts or cleanup operations.',
    successStatus: 204,
    successDescription: "User's articles and comments successfully unpublished",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminUsers = os
  .route({
    method: 'GET',
    path: '/api/admin/users',
    tags: ['users', 'admin'],
    summary: 'List all users (Admin)',
    description:
      'Retrieve a list of all users registered on the platform.\n\n### Permissions & Filters:\n- Requires Super Admin privileges.\n- Allows filtering by exact `email` or `username`.\n- Returns paginated list of extended user objects containing email addresses, registration dates, roles, and administrative statuses.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      email: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminUsers = os
  .route({
    method: 'POST',
    path: '/api/admin/users',
    tags: ['users', 'admin'],
    summary: 'Invite a User',
    description:
      'Invite a new user to join the platform by email.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Triggers a system invitation flow and sends an invitation email containing a sign-up link.\n- Handy for invite-only platforms or private enterprise instances.',
    successDescription: 'Successful',
  })
  .input(UserInviteParamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminUsersId = os
  .route({
    method: 'GET',
    path: '/api/admin/users/{id}',
    tags: ['users', 'admin'],
    summary: 'Get user detail (Admin)',
    description:
      'Retrieve details of a single user by numerical ID.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Includes administrative settings, audit notes, email newsletter preferences, and OAuth login identity states.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAdminUsersId = os
  .route({
    method: 'PATCH',
    path: '/api/admin/users/{id}',
    tags: ['users', 'admin'],
    summary: 'Update user profile (Admin)',
    description:
      "Update a user's public profile fields (name, location, bio summary, website) on their behalf. Requires Super Admin credentials.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.string()),
      username: v.optional(v.string()),
      summary: v.optional(v.string()),
      location: v.optional(v.string()),
      website_url: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAdminUsersIdEmail = os
  .route({
    method: 'PUT',
    path: '/api/admin/users/{id}/email',
    tags: ['users', 'admin'],
    summary: 'Update user email (Admin)',
    description:
      "Update a user's primary registration email address. Requires Super Admin credentials.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      email: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAdminUsersIdStatus = os
  .route({
    method: 'PUT',
    path: '/api/admin/users/{id}/status',
    tags: ['users', 'admin'],
    summary: 'Update user moderation status (Admin)',
    description:
      "Manually update a user's moderation status.\n\n### Status Details:\n- **status**: Allowed target states (e.g. `active`, `suspended`, `banned`).\n- **note**: Required reason text recorded in the user's moderation log audit history.\n- Requires Super Admin privileges.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.string(),
      note: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAdminUsersIdNotificationSettings = os
  .route({
    method: 'PUT',
    path: '/api/admin/users/{id}/notification_settings',
    tags: ['users', 'admin'],
    summary: 'Update user notification settings (Admin)',
    description:
      "Update a user's email notification preferences (e.g., unsubscribing them from the system newsletter or the periodic digest). Any subset of the listed properties may be supplied; at least one is required. Requires Super Admin credentials.",
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      notification_setting: v.partial(
        v.object({
          email_newsletter: v.boolean(),
          email_digest_periodic: v.boolean(),
          email_comment_notifications: v.boolean(),
          email_follower_notifications: v.boolean(),
          email_mention_notifications: v.boolean(),
          email_unread_notifications: v.boolean(),
          email_badge_notifications: v.boolean(),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminUsersIdMerge = os
  .route({
    method: 'POST',
    path: '/api/admin/users/{id}/merge',
    tags: ['users', 'admin'],
    summary: 'Merge user into another (Admin)',
    description:
      'Merge a duplicate user account into a target main account.\n\n### Account Merging Behavior:\n- Transfers all comments, articles, reactions, and follows to the target user (`merge_user_id`).\n- Deletes/destroys the source user account in the background once its content has been transferred, so it may still exist briefly after this request returns.\n- High risk! Action is permanent and irreversible.\n- Requires Super Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      merge_user_id: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminUsersUserIdNotes = os
  .route({
    method: 'GET',
    path: '/api/admin/users/{user_id}/notes',
    tags: ['users', 'admin'],
    summary: 'List notes for a user (Admin)',
    description:
      'Retrieve all moderator/administrator audit log notes appended to a user. Requires Super Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminUsersUserIdNotes = os
  .route({
    method: 'POST',
    path: '/api/admin/users/{user_id}/notes',
    tags: ['users', 'admin'],
    summary: 'Add a note to a user (Admin)',
    description:
      'Add a new moderation/audit note to a user.\n\n### Audit Logging Guidelines:\n- **content**: Plaintext description of behavior, infraction, or actions taken.\n- **reason**: Categorized classification (e.g. `spam`, `abuse`, `harassment`, `administrative`).\n- Requires Super Admin credentials.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      content: v.string(),
      reason: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminUsersUserIdIdentities = os
  .route({
    method: 'GET',
    path: '/api/admin/users/{user_id}/identities',
    tags: ['users', 'admin'],
    summary: 'List identities for a user (Admin)',
    description:
      'Retrieve all linked OAuth identities (e.g., GitHub, Twitter, Apple) for a user. Requires Super Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminUsersUserIdIdentities = os
  .route({
    method: 'POST',
    path: '/api/admin/users/{user_id}/identities',
    tags: ['users', 'admin'],
    summary: 'Link an identity to a user (Admin)',
    description:
      "Manually link an OAuth provider identity to a user. Requires Super Admin credentials.\n\n### Identity Binding:\n- **provider**: The login provider name (e.g. `github`, `twitter`).\n- **uid**: The provider's unique user identifier.\n- **username**: The user's username on the provider's service.",
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      provider: v.string(),
      uid: v.string(),
      username: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAdminUsersUserIdIdentitiesId = os
  .route({
    method: 'DELETE',
    path: '/api/admin/users/{user_id}/identities/{id}',
    tags: ['users', 'admin'],
    summary: 'Unlink an identity from a user (Admin)',
    description:
      'Unlink a specific OAuth login provider identity from a user by identity ID. Requires Super Admin credentials.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminUsersIdentitiesBulk = os
  .route({
    method: 'POST',
    path: '/api/admin/users/identities/bulk',
    tags: ['users', 'admin'],
    summary: 'Bulk link identities (Admin)',
    description:
      'Bulk link OAuth identities across multiple users (up to 1,000 entries per request). Entries with a blank, NUL-containing, or > 2,000-byte uid are reported per-entry with status "invalid" without aborting the rest of the batch. Requires Super Admin credentials.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      provider: v.string(),
      identities: v.array(
        v.object({
          user_id: v.pipe(v.number(), v.integer()),
          uid: v.pipe(
            v.string(),
            v.description('Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).'),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVideos = os
  .route({
    method: 'GET',
    path: '/api/videos',
    tags: ['videos', 'articles'],
    summary: 'Articles with a video',
    description:
      'Retrieve a list of articles that contain uploaded videos.\n\n### Videos Overview:\n- Bypasses authentication (can be accessed publicly).\n- Returns articles that are published and include a video asset.\n- Articles are ordered by descending popularity (views, watch time, and reactions).\n- By default, returns 24 video articles per page.',
    successDescription: 'A List of all articles with videos',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
      ),
    }),
  )
  .output(v.array(VideoArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
