import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAgentSessions: t.procedure.output(v.array(AgentSessionIndexSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAgentSessions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AgentSessionShowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAgentSessionsPresign: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsIdRawUrl: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ raw_url: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTotals: t.procedure
    .input(
      v.partial(
        v.object({
          article_id: v.pipe(v.number(), v.integer()),
          organization_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHistorical: t.procedure
    .input(
      v.object({
        start: v.string(),
        end: v.optional(v.string()),
        article_id: v.optional(v.pipe(v.number(), v.integer())),
        organization_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsPastDay: t.procedure
    .input(
      v.partial(
        v.object({
          article_id: v.pipe(v.number(), v.integer()),
          organization_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsReferrers: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.string(),
          end: v.string(),
          article_id: v.pipe(v.number(), v.integer()),
          organization_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTopContributors: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.string(),
          end: v.string(),
          article_id: v.pipe(v.number(), v.integer()),
          organization_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsFollowerEngagement: t.procedure
    .input(v.partial(v.object({ start: v.string(), end: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsDashboard: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.string(),
          end: v.string(),
          article_id: v.pipe(v.number(), v.integer()),
          organization_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHeatmap: t.procedure.input(v.partial(v.object({ end: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticles: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        tag: v.optional(v.string()),
        tags: v.optional(v.string()),
        tags_exclude: v.optional(v.string()),
        username: v.optional(v.string()),
        state: v.optional(v.picklist(['fresh', 'rising', 'all'])),
        top: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(730),
          ),
        ),
        collection_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(ArticleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesSearch: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.string(),
          top: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(730)),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesLatest: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(v.object({ username: v.string(), slug: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        note: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesSemanticSearch: t.procedure
    .input(
      v.object({
        q: v.string(),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        threshold: v.optional(v.number()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticlesPreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSegments: t.procedure
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(SegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSegments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSegmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSegmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSegmentsIdUsers: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdAddUsers: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        user_ids: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(10000))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdRemoveUsers: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        user_ids: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(10000))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievements: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(v.array(BadgeAchievementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadgeAchievements: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievementsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(BadgeAchievementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgeAchievementsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadges: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(v.array(BadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadges: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(BadgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiBadgesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaigns: t.procedure.output(v.array(BillboardCampaignSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBillboardCampaigns: t.procedure
    .input(BillboardCampaignSchema)
    .output(BillboardCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaignsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(BillboardCampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardCampaignsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboards: t.procedure.output(v.array(BillboardSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBillboards: t.procedure
    .input(v.object({}))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        body: v.object({}),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardsIdUnpublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBillboardsPreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      v.object({
        page: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        a_id: v.optional(v.string()),
        p_id: v.optional(v.string()),
      }),
    )
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCommentsPreview: t.procedure
    .input(
      v.partial(
        v.object({
          body_markdown: v.pipe(v.string(), v.description('The comment body in Markdown format')),
        }),
      ),
    )
    .output(v.partial(v.object({ processed_html: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConcepts: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          days: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(ConceptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        days: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ConceptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConceptsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsIdArticles: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        sort: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConcepts: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(ConceptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConcepts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConceptsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConceptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminConceptsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminConceptsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConceptsIdTriggerLookback: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), days: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsSearch: t.procedure
    .input(
      v.object({
        q: v.string(),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        threshold: v.optional(v.number()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      v.partial(
        v.object({
          type_of: v.picklist([
            'live_stream',
            'takeover',
            'other',
            'challenge',
            'meetup',
            'conference',
          ]),
          scope: v.literal('top_level'),
          members: v.boolean(),
          parent_event_id: v.pipe(v.number(), v.integer()),
          child_event_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEvents: t.procedure
    .input(EventInputSchema)
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEventsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsEventIdMemberships: t.procedure
    .input(v.object({ event_id: v.pipe(v.number(), v.integer()) }))
    .output(EventMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsEventIdMemberships: t.procedure
    .input(
      v.object({
        event_id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsEventIdMembershipsId: t.procedure
    .input(
      v.object({ event_id: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEventsEventIdMembershipsId: t.procedure
    .input(
      v.object({
        event_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiFeedbackMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        feedback_message: v.optional(v.object({ status: v.string() })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure.output(v.array(FollowedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFollowersUsers: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFollows: t.procedure
    .input(
      v.partial(
        v.object({
          user_ids: v.array(v.pipe(v.number(), v.integer())),
          organization_ids: v.array(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(v.partial(v.object({ outcome: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthChecksApp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthChecksDatabase: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthChecksCache: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiImages: t.procedure.output(ImageUrlSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiImagesGenerate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstance: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OpenapiJson: t.procedure
    .output(v.object({ openapi: v.string(), info: v.object({}), paths: v.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleAnalytics: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleReactions: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(v.number(), v.integer()),
        article_id: v.optional(v.pipe(v.number(), v.integer())),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameUsers: t.procedure
    .input(
      v.object({
        organization_id_or_username: v.string(),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameListings: t.procedure
    .input(v.object({ organization_id_or_username: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameArticles: t.procedure
    .input(
      v.object({
        organization_id_or_username: v.string(),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          10,
        ),
      }),
    )
    .output(v.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrganizations: t.procedure.input(OrganizationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrganizationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOrganizationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPages: t.procedure
    .input(
      v.partial(
        v.object({
          organization_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          event_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          kind: v.literal('embed'),
        }),
      ),
    )
    .output(v.array(PageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPages: t.procedure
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
          v.pipe(
            v.string(),
            v.description('For internal use, helps similar pages from one another'),
          ),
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
            v.description(
              'For embed_html organization pages, the HTML document (required for them)',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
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
            v.description(
              'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
            ),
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
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPagesPreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        username: v.optional(v.string()),
      }),
    )
    .output(v.array(PodcastEpisodeIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      v.object({
        category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reactable_type: v.picklist(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      v.object({
        category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reactable_type: v.picklist(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesLists: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()), search: v.string() })))
    .output(v.array(RecommendedArticlesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRecommendedArticlesLists: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesListsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RecommendedArticlesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRecommendedArticlesListsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelatedArticles: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(v.number(), v.integer()),
        mode: v.optional(v.picklist(['keyword', 'hybrid']), 'keyword'),
        q: v.pipe(v.string(), v.maxCodePoints(500)),
        sort: v.optional(v.picklist(['recent', 'relevance']), 'recent'),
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
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirects: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(RequestRedirectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRequestRedirects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirectsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RequestRedirectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRequestRedirectsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminRequestRedirectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubforems: t.procedure.output(v.array(SubforemSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSurveys: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        active: v.optional(v.boolean()),
      }),
    )
    .output(v.array(SurveySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSurveys: t.procedure
    .input(SurveyInputSchema)
    .output(SurveyWithPollsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlug: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(SurveyWithPollsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSurveysIdOrSlug: t.procedure.input(v.object({ id_or_slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiSurveysIdOrSlug: t.procedure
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
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Display order within survey'),
                  ),
                  scale_min: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Minimum value for scale polls'),
                  ),
                  scale_max: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollVotes: t.procedure
    .input(
      v.object({
        id_or_slug: v.string(),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        after: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(PollVoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollTextResponses: t.procedure
    .input(
      v.object({
        id_or_slug: v.string(),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          30,
        ),
        after: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(PollTextResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          10,
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(v.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsSupported: t.procedure.output(v.array(TagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiTagsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsIdModerators: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsIdModerators: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrends: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          10,
        ),
      }),
    )
    .output(v.array(TrendSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsIdOrSlug: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsTrendIdOrSlugArticles: t.procedure
    .input(
      v.object({
        trend_id_or_slug: v.string(),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          10,
        ),
      }),
    )
    .output(v.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdLimited: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdLimited: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSpam: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdSpam: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdTrusted: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdTrusted: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdBaseSubscriber: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdBaseSubscriber: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersSearch: t.procedure
    .input(v.object({ email: v.string() }))
    .output(ExtendedUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdUnpublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsers: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          email: v.string(),
          username: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsers: t.procedure.input(UserInviteParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUsersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        username: v.optional(v.string()),
        summary: v.optional(v.string()),
        location: v.optional(v.string()),
        website_url: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdEmail: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        status: v.string(),
        note: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdNotificationSettings: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdMerge: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        merge_user_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdNotes: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersUserIdNotes: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        content: v.string(),
        reason: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdIdentities: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersUserIdIdentities: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        provider: v.string(),
        uid: v.string(),
        username: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUsersUserIdIdentitiesId: t.procedure
    .input(
      v.object({ user_id: v.pipe(v.number(), v.integer()), id: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdentitiesBulk: t.procedure
    .input(
      v.object({
        provider: v.string(),
        identities: v.array(
          v.object({
            user_id: v.pipe(v.number(), v.integer()),
            uid: v.pipe(
              v.string(),
              v.description(
                'Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).',
              ),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVideos: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
          24,
        ),
      }),
    )
    .output(v.array(VideoArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
