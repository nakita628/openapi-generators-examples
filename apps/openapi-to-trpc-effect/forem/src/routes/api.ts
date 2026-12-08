import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
  getApiAgentSessions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentSessionIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAgentSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Title for the session (auto-generated if omitted)',
            }),
          ),
          curated_data: Schema.String.annotate({
            description: 'JSON string of curated session data with messages array and metadata.',
          }),
          s3_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3 object key from presign endpoint (optional).',
            }),
          ),
          tool_name: Schema.optionalKey(
            Schema.Literals([
              'antigravity_cli',
              'claude_code',
              'codex',
              'gemini_cli',
              'github_copilot',
              'opencode',
              'pi',
            ]).annotate({
              description: 'Tool that produced the session (e.g. claude_code, codex).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSessionIndexSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AgentSessionShowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAgentSessionsPresign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_length: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10485760),
          ).annotate({ description: 'Exact size of the raw transcript in bytes.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          s3_key: Schema.String,
          presigned_url: Schema.String,
          headers: Schema.Struct({
            'Content-Type': Schema.String,
            'Content-Length': Schema.String,
            'x-amz-acl': Schema.String,
          }).annotate({
            description:
              'Headers to send with the PUT to presigned_url. Each is part of the signature.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsIdRawUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ raw_url: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHistorical: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsPastDay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsReferrers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTopContributors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsFollowerEngagement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsDashboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          organization_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHeatmap: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ end: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          tag: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          tags_exclude: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['fresh', 'rising', 'all'])),
          top: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(730),
            ),
          ),
          collection_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(Schema.toStandardSchemaV1(ArticleSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          top: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(730),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          article: Schema.Struct({
            title: Schema.optionalKey(Schema.String),
            body_markdown: Schema.optionalKey(Schema.String),
            published: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            series: Schema.optionalKey(Schema.NullOr(Schema.String)),
            main_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
            canonical_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            description: Schema.optionalKey(Schema.String),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Up to 4 tags, as an array of strings',
              }),
            ),
            organization_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            ai_disclosure_level: Schema.optionalKey(
              Schema.Literals(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous']).annotate({
                description: 'Level of AI tooling usage disclosure',
              }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          note: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesSemanticSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          threshold: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            title: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
            cover_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
            slug: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
            comments_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            public_reactions_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            published_at: Schema.optionalKey(Schema.String),
            distance: Schema.optionalKey(Schema.Number),
            similarity: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticlesPreview: t.procedure
    .input(Schema.toStandardSchemaV1(ArticleSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_html: Schema.optionalKey(Schema.String),
          body_html: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          cover_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reading_time_minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ai_disclosure_level: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SegmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSegments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSegmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSegmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSegmentsIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdAddUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          user_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isMaxLength(10000)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdRemoveUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          user_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isMaxLength(10000)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BadgeAchievementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadgeAchievements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          badge_achievement: Schema.optionalKey(
            Schema.Struct({
              user_id: Schema.Number.check(Schema.isInt()),
              badge_id: Schema.Number.check(Schema.isInt()),
              rewarding_context_message_markdown: Schema.optionalKey(Schema.String),
              include_default_description: Schema.optionalKey(Schema.Boolean),
              metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BadgeAchievementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(BadgeAchievementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgeAchievementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BadgeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          badge: Schema.optionalKey(
            Schema.Struct({
              title: Schema.String,
              description: Schema.String,
              remote_badge_image_url: Schema.String,
              credits_awarded: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              allow_multiple_awards: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BadgeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(BadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiBadgesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          badge: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              credits_awarded: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              allow_multiple_awards: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BadgeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaigns: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BillboardCampaignSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBillboardCampaigns: t.procedure
    .input(Schema.toStandardSchemaV1(BillboardCampaignSchema))
    .output(Schema.toStandardSchemaV1(BillboardCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaignsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(BillboardCampaignSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardCampaignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({ description: 'The campaign name (required)' }),
          organization_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Optional organization that owns the campaign',
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Timestamp when the campaign expires and its billboards are taken down',
            }),
          ),
          max_impressions_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "Total impression cap across the campaign's billboards (0 means no cap)",
            }),
          ),
          max_clicks_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: "Total click cap across the campaign's billboards (0 means no cap)",
            }),
          ),
          ideal_daily_impressions: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Target daily impressions for automated 10-minute titration (0 disables pacing)',
            }),
          ),
          delivery_throttle_rate: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillboardCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboards: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BillboardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBillboards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardsIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBillboardsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text (in markdown or raw HTML) of the ad' }),
          ),
          minimized_body_markdown: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional minimized markdown copy',
            }),
          ),
          placement_area: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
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
          render_mode: Schema.Literals(['forem_markdown', 'raw']).pipe(
            Schema.withDecodingDefault(Effect.succeed('forem_markdown')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processed_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
          minimized_processed_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          a_id: Schema.optionalKey(Schema.String),
          p_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommentsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'The comment body in Markdown format' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ processed_html: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConcepts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConceptSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConceptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConceptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          concept: Schema.optionalKey(
            Schema.Struct({
              score: Schema.optionalKey(Schema.Number),
              description: Schema.optionalKey(Schema.String),
              similarity_threshold: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConceptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsIdArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          sort: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConcepts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConceptSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConcepts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concept: Schema.optionalKey(
            Schema.Struct({
              name: Schema.String,
              description: Schema.optionalKey(Schema.String),
              parent_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              similarity_threshold: Schema.optionalKey(Schema.Number),
              score: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConceptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConceptsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConceptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminConceptsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminConceptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          concept: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              parent_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              similarity_threshold: Schema.optionalKey(Schema.Number),
              score: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConceptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConceptsIdTriggerLookback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          days: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          threshold: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            name: Schema.optionalKey(Schema.String),
            slug: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
            parent_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            score: Schema.optionalKey(Schema.Number),
            similarity_threshold: Schema.optionalKey(Schema.NullOr(Schema.Number)),
            created_at: Schema.optionalKey(Schema.String),
            updated_at: Schema.optionalKey(Schema.String),
            distance: Schema.optionalKey(Schema.Number),
            similarity: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_of: Schema.optionalKey(
            Schema.Literals([
              'live_stream',
              'takeover',
              'other',
              'challenge',
              'meetup',
              'conference',
            ]),
          ),
          scope: Schema.optionalKey(Schema.Literal('top_level')),
          members: Schema.optionalKey(Schema.Boolean),
          parent_event_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          child_event_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEvents: t.procedure
    .input(Schema.toStandardSchemaV1(EventInputSchema))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          event: Schema.Struct({
            title: Schema.String,
            event_name_slug: Schema.String,
            event_variation_slug: Schema.String,
            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
            body_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
            full_details: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Full text dump of all event details.',
              }),
            ),
            primary_stream_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            published: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            elevated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            priority_elevation: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
            }),
            allow_articles: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            bg_color_hex: Schema.optionalKey(Schema.NullOr(Schema.String)),
            start_time: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            end_time: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            type_of: Schema.optionalKey(
              Schema.Literals([
                'live_stream',
                'takeover',
                'other',
                'challenge',
                'meetup',
                'conference',
              ]),
            ),
            organization_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            cover_image: Schema.optionalKey(
              Schema.NullOr(Schema.instanceOf(File)).annotate({
                description:
                  'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
              }),
            ),
            banner_image: Schema.optionalKey(
              Schema.NullOr(Schema.instanceOf(File)).annotate({
                description: 'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
              }),
            ),
            tag_list: Schema.optionalKey(Schema.NullOr(Schema.String)),
            parent_event_ids: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            ),
            sub_event_ids: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            ),
            sub_event_memberships: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  child_event_id: Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  role: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  featured: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
            data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsEventIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(EventMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsEventIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.Number.check(Schema.isInt()),
          event_membership: Schema.Struct({
            child_event_id: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
            position: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
              }),
            ),
            role: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
              ),
            ),
            featured: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsEventIdMembershipsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEventsEventIdMembershipsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          event_membership: Schema.Struct({
            child_event_id: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
            position: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
              }),
            ),
            role: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ),
              ),
            ),
            featured: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiFeedbackMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          feedback_message: Schema.optionalKey(Schema.Struct({ status: Schema.String })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FollowedTagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowersUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            type_of: Schema.optionalKey(
              Schema.String.annotate({ description: 'user_follower by default' }),
            ),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            user_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: "The follower's user id",
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The follower's name" }),
            ),
            path: Schema.optionalKey(
              Schema.String.annotate({ description: "A path to the follower's profile" }),
            ),
            profile_image: Schema.optionalKey(
              Schema.String.annotate({ description: 'Profile image (640x640)' }),
            ),
          }).annotate({ description: 'A follower' }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFollows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          organization_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ outcome: Schema.optionalKey(Schema.String) })),
    )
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
  postApiImages: t.procedure.output(Schema.toStandardSchemaV1(ImageUrlSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiImagesGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'A description of the image to generate.' }),
          aspect_ratio: Schema.optionalKey(
            Schema.Literals([
              '1:1',
              '2:3',
              '3:2',
              '3:4',
              '4:3',
              '4:5',
              '5:4',
              '9:16',
              '16:9',
              '21:9',
            ]).annotate({
              description: "Aspect ratio of the image. Defaults to this Forem's cover image shape.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageUrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstance: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OpenapiJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          openapi: Schema.String,
          info: Schema.Struct({}),
          paths: Schema.Struct({}),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Number.check(Schema.isInt()),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            title: Schema.String,
            path: Schema.String,
            url: Schema.String,
            user_id: Schema.Number.check(Schema.isInt()),
            organization_id: Schema.Number.check(Schema.isInt()),
            published_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updated_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            page_views_count: Schema.Number.check(Schema.isInt()),
            public_reactions_count: Schema.Number.check(Schema.isInt()),
            comments_count: Schema.Number.check(Schema.isInt()),
            daily: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  date: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  page_views: Schema.Number.check(Schema.isInt()),
                  comments: Schema.Number.check(Schema.isInt()),
                  reactions: Schema.Struct({
                    total: Schema.Number.check(Schema.isInt()),
                    like: Schema.Number.check(Schema.isInt()),
                    readinglist: Schema.Number.check(Schema.isInt()),
                    unicorn: Schema.Number.check(Schema.isInt()),
                    exploding_head: Schema.Number.check(Schema.isInt()),
                    raised_hands: Schema.Number.check(Schema.isInt()),
                    fire: Schema.Number.check(Schema.isInt()),
                  }),
                }),
              ).annotate({ description: 'Present only when start and end are given.' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Number.check(Schema.isInt()),
          article_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            article_id: Schema.Number.check(Schema.isInt()),
            category: Schema.String,
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            user: Schema.Struct({
              user_id: Schema.Number.check(Schema.isInt()),
              username: Schema.String,
              name: Schema.String,
              github_username: Schema.NullOr(Schema.String),
              twitter_username: Schema.NullOr(Schema.String),
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_username: Schema.String,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameListings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_username: Schema.String,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrganizations: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          type_of: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          twitter_username: Schema.optionalKey(Schema.String),
          github_username: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          joined_at: Schema.optionalKey(Schema.String),
          tech_stack: Schema.optionalKey(Schema.String),
          tag_line: Schema.optionalKey(Schema.NullOr(Schema.String)),
          story: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          event_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          kind: Schema.optionalKey(Schema.Literal('embed')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the page' })),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Used to link to this page in URLs, must be unique and URL-safe',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For internal use, helps similar pages from one another',
            }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The text (in markdown) of the page (required unless the template is embed_html)',
            }),
          ),
          body_html: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For embed_html organization pages, the HTML document (required for them)',
            }),
          ),
          slug_suffix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For organization pages, the part of the slug after the organization prefix',
            }),
          ),
          body_json: Schema.optionalKey(
            Schema.String.annotate({ description: 'For JSON pages, the JSON body' }),
          ),
          is_top_level_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            }),
          ),
          organization_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the organization the page belongs to' }),
          ),
          event_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the event the page belongs to' }),
          ),
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Display order position for organization pages',
            }),
          ),
          show_in_navigation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
          }),
          template: Schema.Literals([
            'contained',
            'full_within_layout',
            'nav_bar_included',
            'json',
            'css',
            'txt',
            'embed_html',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
            .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          title: Schema.String.annotate({ description: 'Title of the page' }),
          slug: Schema.String.annotate({
            description: 'Used to link to this page in URLs, must be unique and URL-safe',
          }),
          description: Schema.String.annotate({
            description: 'For internal use, helps similar pages from one another',
          }),
          body_markdown: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The text (in markdown) of the ad (required)',
            }),
          ),
          body_json: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'For JSON pages, the JSON body' }),
          ),
          body_html: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
            }),
          ),
          is_top_level_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            }),
          ),
          social_image: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          organization_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'The ID of the organization the page belongs to, if any' }),
          ),
          event_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'The ID of the event the page belongs to, if any' }),
          ),
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Display order position for organization pages',
            }),
          ),
          show_in_navigation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
          }),
          template: Schema.Literals([
            'contained',
            'full_within_layout',
            'nav_bar_included',
            'json',
            'css',
            'txt',
            'embed_html',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
            .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPagesPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text (in markdown) of the page' }),
          ),
          body_html: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Raw HTML for site admin pages when body_markdown is omitted',
            }),
          ),
          organization_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'The ID of the organization the page belongs to, if previewing an organization page',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ processed_html: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PodcastEpisodeIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
          reactable_id: Schema.Number.check(Schema.isInt32()),
          reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
          reactable_id: Schema.Number.check(Schema.isInt32()),
          reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RecommendedArticlesListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRecommendedArticlesLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          placement_area: Schema.String,
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.Number.check(Schema.isInt()),
          article_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecommendedArticlesListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesListsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RecommendedArticlesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRecommendedArticlesListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          placement_area: Schema.optionalKey(Schema.String),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          article_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecommendedArticlesListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelatedArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Number.check(Schema.isInt()),
          mode: Schema.Literals(['keyword', 'hybrid']).pipe(
            Schema.withDecodingDefault(Effect.succeed('keyword')),
          ),
          q: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ),
          sort: Schema.Literals(['recent', 'relevance']).pipe(
            Schema.withDecodingDefault(Effect.succeed('recent')),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = ArticleIndexSchema
            const M1 = Schema.Struct({
              discovery_match: Schema.Array(Schema.Literals(['keyword', 'semantic'])),
              discovery_rank: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Relevance score, comparable within one response only.',
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RequestRedirectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRequestRedirects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_redirect: Schema.optionalKey(
            Schema.Struct({
              original_url: Schema.String,
              destination_url: Schema.String,
              request_domain: Schema.String,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestRedirectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RequestRedirectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRequestRedirectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminRequestRedirectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          request_redirect: Schema.optionalKey(
            Schema.Struct({
              original_url: Schema.optionalKey(Schema.String),
              destination_url: Schema.optionalKey(Schema.String),
              request_domain: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestRedirectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubforems: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SubforemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SurveySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSurveys: t.procedure
    .input(Schema.toStandardSchemaV1(SurveyInputSchema))
    .output(Schema.toStandardSchemaV1(SurveyWithPollsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(SurveyWithPollsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSurveysIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSurveysIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_slug: Schema.String,
          survey: Schema.Struct({
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'Title of the survey' }),
            ),
            survey_type_of: Schema.optionalKey(
              Schema.Literals(['community_pulse', 'industry', 'fun', 'beta_testing']).annotate({
                description: 'Survey category',
              }),
            ),
            type_of: Schema.optionalKey(
              Schema.Literals(['community_pulse', 'industry', 'fun', 'beta_testing']).annotate({
                description: 'Survey category (alias of survey_type_of)',
              }),
            ),
            active: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the survey is active' }),
            ),
            display_title: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether to show the title to respondents' }),
            ),
            allow_resubmission: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether users can submit multiple times' }),
            ),
            daily_email_distributions: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Daily email distributions count',
              }),
            ),
            extra_email_context_paragraph: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional context paragraph for emails',
              }),
            ),
            target_response_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Target response count',
              }),
            ),
            target_completion_date: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Target completion date in the future' }),
            ),
            polls: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ description: 'ID of the poll to update, omit for new polls' }),
                  ),
                  prompt_markdown: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Question text in markdown' }),
                  ),
                  poll_type_of: Schema.optionalKey(
                    Schema.Literals([
                      'single_choice',
                      'multiple_choice',
                      'scale',
                      'text_input',
                    ]).annotate({ description: 'Poll type' }),
                  ),
                  type_of: Schema.optionalKey(
                    Schema.Literals([
                      'single_choice',
                      'multiple_choice',
                      'scale',
                      'text_input',
                    ]).annotate({ description: 'Poll type (alias of poll_type_of)' }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Display order within survey',
                    }),
                  ),
                  scale_min: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Minimum value for scale polls',
                    }),
                  ),
                  scale_max: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Maximum value for scale polls',
                    }),
                  ),
                  _destroy: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Set to true to destroy this poll' }),
                  ),
                  poll_options: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the option to update, omit for new options',
                            }),
                        ),
                        markdown: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Option markdown text' }),
                        ),
                        supplementary_text: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Optional supplementary text' }),
                        ),
                        position: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description: 'Display order within poll',
                          }),
                        ),
                        _destroy: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Set to true to destroy this option',
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SurveyWithPollsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollVotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_slug: Schema.String,
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PollVoteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollTextResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_slug: Schema.String,
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PollTextResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['javascript'] }),
          pretty_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          short_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          wiki_body_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
          supported: Schema.optionalKey(Schema.Boolean),
          bg_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#1E90FF'] }),
          ),
          text_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#FFFFFF'] }),
          ),
          context_note_instructions: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendedTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsSupported: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          pretty_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          short_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          wiki_body_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
          supported: Schema.optionalKey(Schema.Boolean),
          bg_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#1E90FF'] }),
          ),
          text_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#FFFFFF'] }),
          ),
          context_note_instructions: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendedTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsIdModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ben'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tag_name: Schema.String,
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          username: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsIdModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ben'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tag_name: Schema.String,
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          username: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrendSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsTrendIdOrSlugArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trend_id_or_slug: Schema.String,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdLimited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdLimited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSpam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdSpam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdTrusted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdTrusted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdBaseSubscriber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdBaseSubscriber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExtendedUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          email: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserInviteParamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          website_url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), email: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          status: Schema.String,
          note: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdNotificationSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          notification_setting: Schema.Struct({
            email_newsletter: Schema.optionalKey(Schema.Boolean),
            email_digest_periodic: Schema.optionalKey(Schema.Boolean),
            email_comment_notifications: Schema.optionalKey(Schema.Boolean),
            email_follower_notifications: Schema.optionalKey(Schema.Boolean),
            email_mention_notifications: Schema.optionalKey(Schema.Boolean),
            email_unread_notifications: Schema.optionalKey(Schema.Boolean),
            email_badge_notifications: Schema.optionalKey(Schema.Boolean),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          merge_user_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersUserIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()),
          content: Schema.String,
          reason: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersUserIdIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()),
          provider: Schema.String,
          uid: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUsersUserIdIdentitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdentitiesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String,
          identities: Schema.Array(
            Schema.Struct({
              user_id: Schema.Number.check(Schema.isInt()),
              uid: Schema.String.annotate({
                description:
                  'Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).',
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(24))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoArticleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
