import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiAgentSessions: t.procedure.output(z.array(AgentSessionIndexSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAgentSessions: t.procedure
    .input(
      z.object({
        title: z
          .string()
          .meta({ description: 'Title for the session (auto-generated if omitted)' })
          .exactOptional(),
        curated_data: z
          .string()
          .meta({
            description: 'JSON string of curated session data with messages array and metadata.',
          }),
        s3_key: z
          .string()
          .meta({ description: 'S3 object key from presign endpoint (optional).' })
          .exactOptional(),
        tool_name: z
          .enum([
            'antigravity_cli',
            'claude_code',
            'codex',
            'gemini_cli',
            'github_copilot',
            'opencode',
            'pi',
          ])
          .meta({ description: 'Tool that produced the session (e.g. claude_code, codex).' })
          .exactOptional(),
      }),
    )
    .output(AgentSessionIndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AgentSessionShowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAgentSessionsPresign: t.procedure
    .input(
      z.object({
        content_length: z
          .int()
          .min(1)
          .max(10485760)
          .meta({ description: 'Exact size of the raw transcript in bytes.' }),
      }),
    )
    .output(
      z.object({
        s3_key: z.string(),
        presigned_url: z.string(),
        headers: z
          .object({
            'Content-Type': z.string(),
            'Content-Length': z.string(),
            'x-amz-acl': z.string(),
          })
          .meta({
            description:
              'Headers to send with the PUT to presigned_url. Each is part of the signature.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsIdRawUrl: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ raw_url: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTotals: t.procedure
    .input(
      z.object({ article_id: z.int().exactOptional(), organization_id: z.int().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHistorical: t.procedure
    .input(
      z.object({
        start: z.string(),
        end: z.string().exactOptional(),
        article_id: z.int().exactOptional(),
        organization_id: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsPastDay: t.procedure
    .input(
      z.object({ article_id: z.int().exactOptional(), organization_id: z.int().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsReferrers: t.procedure
    .input(
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        article_id: z.int().exactOptional(),
        organization_id: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTopContributors: t.procedure
    .input(
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        article_id: z.int().exactOptional(),
        organization_id: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsFollowerEngagement: t.procedure
    .input(z.object({ start: z.string().exactOptional(), end: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsDashboard: t.procedure
    .input(
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        article_id: z.int().exactOptional(),
        organization_id: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHeatmap: t.procedure
    .input(z.object({ end: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticles: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        tag: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        tags_exclude: z.string().exactOptional(),
        username: z.string().exactOptional(),
        state: z.enum(['fresh', 'rising', 'all']).exactOptional(),
        top: z.int32().min(1).max(730).exactOptional(),
        collection_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(ArticleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesSearch: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        top: z.int().min(1).max(730).exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesLatest: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      z.object({
        id: z.int32().min(1),
        article: z
          .object({
            title: z.string().exactOptional(),
            body_markdown: z.string().exactOptional(),
            published: z.boolean().default(false).exactOptional(),
            series: z.string().nullable().exactOptional(),
            main_image: z.string().nullable().exactOptional(),
            canonical_url: z.string().nullable().exactOptional(),
            description: z.string().exactOptional(),
            tags: z
              .array(z.string())
              .meta({ description: 'Up to 4 tags, as an array of strings' })
              .exactOptional(),
            organization_id: z.int().nullable().exactOptional(),
            ai_disclosure_level: z
              .enum(['not_disclosed', 'no_ai', 'some_ai', 'fully_autonomous'])
              .meta({ description: 'Level of AI tooling usage disclosure' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(z.object({ username: z.string(), slug: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(z.object({ id: z.int32().min(1), note: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesSemanticSearch: t.procedure
    .input(
      z.object({
        q: z.string(),
        per_page: z.int().exactOptional(),
        page: z.int().exactOptional(),
        threshold: z.number().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.int().exactOptional(),
          title: z.string().exactOptional(),
          description: z.string().nullable().exactOptional(),
          cover_image: z.string().nullable().exactOptional(),
          slug: z.string().exactOptional(),
          path: z.string().exactOptional(),
          url: z.string().exactOptional(),
          comments_count: z.int().exactOptional(),
          public_reactions_count: z.int().exactOptional(),
          published_at: z.string().exactOptional(),
          distance: z.number().exactOptional(),
          similarity: z.number().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticlesPreview: t.procedure
    .input(ArticleSchema)
    .output(
      z.object({
        processed_html: z.string().exactOptional(),
        body_html: z.string().exactOptional(),
        title: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        tags: z.array(z.string()).nullable().exactOptional(),
        cover_image: z.string().nullable().exactOptional(),
        reading_time_minutes: z.int().exactOptional(),
        ai_disclosure_level: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSegments: t.procedure
    .input(z.object({ per_page: z.int32().min(1).max(1000).default(30).exactOptional() }))
    .output(z.array(SegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSegments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSegmentsId: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSegmentsId: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSegmentsIdUsers: t.procedure
    .input(
      z.object({
        id: z.int32().min(1),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdAddUsers: t.procedure
    .input(
      z.object({ id: z.int32().min(1), user_ids: z.array(z.int()).max(10000).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdRemoveUsers: t.procedure
    .input(
      z.object({ id: z.int32().min(1), user_ids: z.array(z.int()).max(10000).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievements: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(z.array(BadgeAchievementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadgeAchievements: t.procedure
    .input(
      z.object({
        badge_achievement: z
          .object({
            user_id: z.int(),
            badge_id: z.int(),
            rewarding_context_message_markdown: z.string().exactOptional(),
            include_default_description: z.boolean().exactOptional(),
            metadata: z.looseObject({}).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(BadgeAchievementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievementsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(BadgeAchievementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgeAchievementsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBadges: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(z.array(BadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadges: t.procedure
    .input(
      z.object({
        badge: z
          .object({
            title: z.string(),
            description: z.string(),
            remote_badge_image_url: z.string(),
            credits_awarded: z.int().exactOptional(),
            allow_multiple_awards: z.boolean().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(BadgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(BadgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiBadgesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        badge: z
          .object({
            title: z.string().exactOptional(),
            description: z.string().exactOptional(),
            credits_awarded: z.int().exactOptional(),
            allow_multiple_awards: z.boolean().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(BadgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaigns: t.procedure.output(z.array(BillboardCampaignSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBillboardCampaigns: t.procedure
    .input(BillboardCampaignSchema)
    .output(BillboardCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaignsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(BillboardCampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardCampaignsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().meta({ description: 'The campaign name (required)' }),
        organization_id: z
          .int()
          .nullable()
          .meta({ description: 'Optional organization that owns the campaign' })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Timestamp when the campaign expires and its billboards are taken down',
          })
          .exactOptional(),
        max_impressions_count: z
          .int()
          .meta({
            description: "Total impression cap across the campaign's billboards (0 means no cap)",
          })
          .exactOptional(),
        max_clicks_count: z
          .int()
          .meta({
            description: "Total click cap across the campaign's billboards (0 means no cap)",
          })
          .exactOptional(),
        ideal_daily_impressions: z
          .int()
          .meta({
            description:
              'Target daily impressions for automated 10-minute titration (0 disables pacing)',
          })
          .exactOptional(),
        delivery_throttle_rate: z
          .number()
          .meta({
            description:
              'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
          })
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(BillboardCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboards: t.procedure.output(z.array(BillboardSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBillboards: t.procedure
    .input(z.object({}))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardsId: t.procedure.input(z.object({ id: z.int32().min(1) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiBillboardsId: t.procedure
    .input(z.object({ id: z.int32().min(1), body: z.object({}) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardsIdUnpublish: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBillboardsPreview: t.procedure
    .input(
      z.object({
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown or raw HTML) of the ad' })
          .exactOptional(),
        minimized_body_markdown: z
          .string()
          .nullable()
          .meta({ description: 'Optional minimized markdown copy' })
          .exactOptional(),
        placement_area: z
          .enum([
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
          ])
          .nullable()
          .exactOptional(),
        render_mode: z.enum(['forem_markdown', 'raw']).default('forem_markdown').exactOptional(),
      }),
    )
    .output(
      z.object({
        processed_html: z.string().nullable().exactOptional(),
        minimized_processed_html: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      z.object({
        page: z.string().exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        a_id: z.string().exactOptional(),
        p_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCommentsPreview: t.procedure
    .input(
      z.object({
        body_markdown: z
          .string()
          .meta({ description: 'The comment body in Markdown format' })
          .exactOptional(),
      }),
    )
    .output(z.object({ processed_html: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConcepts: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        days: z.int().exactOptional(),
      }),
    )
    .output(z.array(ConceptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsId: t.procedure
    .input(z.object({ id: z.int(), days: z.int().exactOptional() }))
    .output(ConceptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConceptsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        concept: z
          .object({
            score: z.number().exactOptional(),
            description: z.string().exactOptional(),
            similarity_threshold: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ConceptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsIdArticles: t.procedure
    .input(
      z.object({
        id: z.int(),
        sort: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConcepts: t.procedure
    .input(z.object({ page: z.int().exactOptional(), per_page: z.int().exactOptional() }))
    .output(z.array(ConceptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConcepts: t.procedure
    .input(
      z.object({
        concept: z
          .object({
            name: z.string(),
            description: z.string().exactOptional(),
            parent_id: z.int().nullable().exactOptional(),
            similarity_threshold: z.number().exactOptional(),
            score: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ConceptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConceptsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConceptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminConceptsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAdminConceptsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        concept: z
          .object({
            name: z.string().exactOptional(),
            description: z.string().exactOptional(),
            parent_id: z.int().nullable().exactOptional(),
            similarity_threshold: z.number().exactOptional(),
            score: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ConceptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConceptsIdTriggerLookback: t.procedure
    .input(z.object({ id: z.int(), days: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsSearch: t.procedure
    .input(
      z.object({
        q: z.string(),
        per_page: z.int().exactOptional(),
        threshold: z.number().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.int().exactOptional(),
          name: z.string().exactOptional(),
          slug: z.string().exactOptional(),
          description: z.string().nullable().exactOptional(),
          parent_id: z.int().nullable().exactOptional(),
          score: z.number().exactOptional(),
          similarity_threshold: z.number().nullable().exactOptional(),
          created_at: z.string().exactOptional(),
          updated_at: z.string().exactOptional(),
          distance: z.number().exactOptional(),
          similarity: z.number().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      z.object({
        type_of: z
          .enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'])
          .exactOptional(),
        scope: z.literal('top_level').exactOptional(),
        members: z.boolean().exactOptional(),
        parent_event_id: z.int().exactOptional(),
        child_event_id: z.int().exactOptional(),
      }),
    )
    .output(z.array(EventSchema))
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
    .input(z.object({ id: z.int() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiEventsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        event: z.object({
          title: z.string(),
          event_name_slug: z.string(),
          event_variation_slug: z.string(),
          description: z.string().nullable().exactOptional(),
          body_markdown: z.string().nullable().exactOptional(),
          full_details: z
            .string()
            .nullable()
            .meta({ description: 'Full text dump of all event details.' })
            .exactOptional(),
          primary_stream_url: z.string().nullable().exactOptional(),
          published: z.boolean().default(false).exactOptional(),
          elevated: z.boolean().default(false).exactOptional(),
          priority_elevation: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
            })
            .exactOptional(),
          allow_articles: z.boolean().default(false).exactOptional(),
          bg_color_hex: z.string().nullable().exactOptional(),
          start_time: z.iso.datetime({ offset: true }),
          end_time: z.iso.datetime({ offset: true }),
          type_of: z
            .enum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'])
            .exactOptional(),
          organization_id: z.int().nullable().exactOptional(),
          cover_image: z
            .file()
            .nullable()
            .meta({
              description:
                'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
            })
            .exactOptional(),
          banner_image: z
            .file()
            .nullable()
            .meta({
              description: 'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
            })
            .exactOptional(),
          tag_list: z.string().nullable().exactOptional(),
          parent_event_ids: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            )
            .exactOptional(),
          sub_event_ids: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            )
            .exactOptional(),
          sub_event_memberships: z
            .array(
              z.object({
                child_event_id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                position: z.int().exactOptional(),
                role: z.string().nullable().exactOptional(),
                featured: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
          data: z.object({}).nullable().exactOptional(),
        }),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsEventIdMemberships: t.procedure
    .input(z.object({ event_id: z.int() }))
    .output(EventMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsEventIdMemberships: t.procedure
    .input(
      z.object({
        event_id: z.int(),
        event_membership: z.object({
          child_event_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          position: z
            .int()
            .meta({
              description:
                'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
            })
            .exactOptional(),
          role: z.string().max(64).nullable().exactOptional(),
          featured: z.boolean().default(false).exactOptional(),
        }),
      }),
    )
    .output(EventMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsEventIdMembershipsId: t.procedure
    .input(z.object({ event_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEventsEventIdMembershipsId: t.procedure
    .input(
      z.object({
        event_id: z.int(),
        id: z.int(),
        event_membership: z.object({
          child_event_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          position: z
            .int()
            .meta({
              description:
                'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
            })
            .exactOptional(),
          role: z.string().max(64).nullable().exactOptional(),
          featured: z.boolean().default(false).exactOptional(),
        }),
      }),
    )
    .output(EventMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiFeedbackMessagesId: t.procedure
    .input(
      z.object({ id: z.int(), feedback_message: z.object({ status: z.string() }).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure.output(z.array(FollowedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFollowersUsers: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .object({
            type_of: z.string().meta({ description: 'user_follower by default' }).exactOptional(),
            id: z.int32().exactOptional(),
            user_id: z.int32().meta({ description: "The follower's user id" }).exactOptional(),
            name: z.string().meta({ description: "The follower's name" }).exactOptional(),
            path: z
              .string()
              .meta({ description: "A path to the follower's profile" })
              .exactOptional(),
            profile_image: z
              .string()
              .meta({ description: 'Profile image (640x640)' })
              .exactOptional(),
          })
          .meta({ description: 'A follower' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFollows: t.procedure
    .input(
      z.object({
        user_ids: z.array(z.int()).exactOptional(),
        organization_ids: z.array(z.int()).exactOptional(),
      }),
    )
    .output(z.object({ outcome: z.string().exactOptional() }))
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
      z.object({
        prompt: z
          .string()
          .max(1000)
          .meta({ description: 'A description of the image to generate.' }),
        aspect_ratio: z
          .enum(['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'])
          .meta({
            description: "Aspect ratio of the image. Defaults to this Forem's cover image shape.",
          })
          .exactOptional(),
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
    .output(z.object({ openapi: z.string(), info: z.object({}), paths: z.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleAnalytics: t.procedure
    .input(
      z.object({
        organization_id: z.int(),
        page: z.int().min(1).max(1000).default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(30).exactOptional(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.int(),
          title: z.string(),
          path: z.string(),
          url: z.string(),
          user_id: z.int(),
          organization_id: z.int(),
          published_at: z.iso.datetime({ offset: true }),
          updated_at: z.iso.datetime({ offset: true }),
          page_views_count: z.int(),
          public_reactions_count: z.int(),
          comments_count: z.int(),
          daily: z
            .array(
              z.object({
                date: z.iso.date(),
                page_views: z.int(),
                comments: z.int(),
                reactions: z.object({
                  total: z.int(),
                  like: z.int(),
                  readinglist: z.int(),
                  unicorn: z.int(),
                  exploding_head: z.int(),
                  raised_hands: z.int(),
                  fire: z.int(),
                }),
              }),
            )
            .meta({ description: 'Present only when start and end are given.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleReactions: t.procedure
    .input(
      z.object({
        organization_id: z.int(),
        article_id: z.int().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int().min(1).max(1000).default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(30).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          article_id: z.int(),
          category: z.string(),
          created_at: z.iso.datetime({ offset: true }),
          user: z.object({
            user_id: z.int(),
            username: z.string(),
            name: z.string(),
            github_username: z.string().nullable(),
            twitter_username: z.string().nullable(),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameUsers: t.procedure
    .input(
      z.object({
        organization_id_or_username: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameListings: t.procedure
    .input(z.object({ organization_id_or_username: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameArticles: t.procedure
    .input(
      z.object({
        organization_id_or_username: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrganizations: t.procedure.input(OrganizationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrganizationsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOrganizationsId: t.procedure
    .input(
      z.object({
        id: z.int32().min(1),
        type_of: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        twitter_username: z.string().exactOptional(),
        github_username: z.string().exactOptional(),
        url: z.string().exactOptional(),
        location: z.string().exactOptional(),
        joined_at: z.string().exactOptional(),
        tech_stack: z.string().exactOptional(),
        tag_line: z.string().nullable().exactOptional(),
        story: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPages: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        event_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        kind: z.literal('embed').exactOptional(),
      }),
    )
    .output(z.array(PageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPages: t.procedure
    .input(
      z.object({
        title: z.string().meta({ description: 'Title of the page' }).exactOptional(),
        slug: z
          .string()
          .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'For internal use, helps similar pages from one another' })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({
            description:
              'The text (in markdown) of the page (required unless the template is embed_html)',
          })
          .exactOptional(),
        body_html: z
          .string()
          .meta({
            description: 'For embed_html organization pages, the HTML document (required for them)',
          })
          .exactOptional(),
        slug_suffix: z
          .string()
          .meta({
            description:
              'For organization pages, the part of the slug after the organization prefix',
          })
          .exactOptional(),
        body_json: z
          .string()
          .meta({ description: 'For JSON pages, the JSON body' })
          .exactOptional(),
        is_top_level_path: z
          .boolean()
          .meta({
            description:
              "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          })
          .exactOptional(),
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the organization the page belongs to' })
          .exactOptional(),
        event_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the event the page belongs to' })
          .exactOptional(),
        position: z
          .int32()
          .meta({ description: 'Display order position for organization pages' })
          .exactOptional(),
        show_in_navigation: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
          })
          .exactOptional(),
        template: z
          .enum([
            'contained',
            'full_within_layout',
            'nav_bar_included',
            'json',
            'css',
            'txt',
            'embed_html',
          ])
          .default('contained')
          .meta({ description: 'Controls what kind of layout the page is rendered in' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      z.object({
        id: z.int32().min(1),
        title: z.string().meta({ description: 'Title of the page' }),
        slug: z
          .string()
          .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
        description: z
          .string()
          .meta({ description: 'For internal use, helps similar pages from one another' }),
        body_markdown: z
          .string()
          .nullable()
          .meta({ description: 'The text (in markdown) of the ad (required)' })
          .exactOptional(),
        body_json: z
          .string()
          .nullable()
          .meta({ description: 'For JSON pages, the JSON body' })
          .exactOptional(),
        body_html: z
          .string()
          .nullable()
          .meta({
            description: 'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
          })
          .exactOptional(),
        is_top_level_path: z
          .boolean()
          .meta({
            description:
              "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          })
          .exactOptional(),
        social_image: z.object({}).nullable().exactOptional(),
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The ID of the organization the page belongs to, if any' })
          .exactOptional(),
        event_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The ID of the event the page belongs to, if any' })
          .exactOptional(),
        position: z
          .int32()
          .meta({ description: 'Display order position for organization pages' })
          .exactOptional(),
        show_in_navigation: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
          })
          .exactOptional(),
        template: z
          .enum([
            'contained',
            'full_within_layout',
            'nav_bar_included',
            'json',
            'css',
            'txt',
            'embed_html',
          ])
          .default('contained')
          .meta({ description: 'Controls what kind of layout the page is rendered in' }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPagesPreview: t.procedure
    .input(
      z.object({
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown) of the page' })
          .exactOptional(),
        body_html: z
          .string()
          .nullable()
          .meta({ description: 'Raw HTML for site admin pages when body_markdown is omitted' })
          .exactOptional(),
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'The ID of the organization the page belongs to, if previewing an organization page',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ processed_html: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(PodcastEpisodeIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      z.object({
        category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: z.int32(),
        reactable_type: z.enum(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      z.object({
        category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: z.int32(),
        reactable_type: z.enum(['Comment', 'Article', 'User']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesLists: t.procedure
    .input(z.object({ page: z.int().exactOptional(), search: z.string().exactOptional() }))
    .output(z.array(RecommendedArticlesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRecommendedArticlesLists: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        placement_area: z.string(),
        expires_at: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z.int(),
        article_ids: z.array(z.int()).exactOptional(),
      }),
    )
    .output(RecommendedArticlesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesListsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RecommendedArticlesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRecommendedArticlesListsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().exactOptional(),
        placement_area: z.string().exactOptional(),
        expires_at: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z.int().exactOptional(),
        article_ids: z.array(z.int()).exactOptional(),
      }),
    )
    .output(RecommendedArticlesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelatedArticles: t.procedure
    .input(
      z.object({
        organization_id: z.int(),
        mode: z.enum(['keyword', 'hybrid']).default('keyword').exactOptional(),
        q: z.string().max(500),
        sort: z.enum(['recent', 'relevance']).default('recent').exactOptional(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        page: z.int().min(1).max(1000).default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(30).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.intersection(
          ArticleIndexSchema,
          z.object({
            discovery_match: z.array(z.enum(['keyword', 'semantic'])),
            discovery_rank: z
              .number()
              .meta({ description: 'Relevance score, comparable within one response only.' })
              .exactOptional(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirects: t.procedure
    .input(z.object({ page: z.int().exactOptional(), per_page: z.int().exactOptional() }))
    .output(z.array(RequestRedirectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRequestRedirects: t.procedure
    .input(
      z.object({
        request_redirect: z
          .object({
            original_url: z.string(),
            destination_url: z.string(),
            request_domain: z.string(),
          })
          .exactOptional(),
      }),
    )
    .output(RequestRedirectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirectsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RequestRedirectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRequestRedirectsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAdminRequestRedirectsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        request_redirect: z
          .object({
            original_url: z.string().exactOptional(),
            destination_url: z.string().exactOptional(),
            request_domain: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(RequestRedirectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubforems: t.procedure.output(z.array(SubforemSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSurveys: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        active: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(SurveySchema))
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
    .input(z.object({ id_or_slug: z.string() }))
    .output(SurveyWithPollsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSurveysIdOrSlug: t.procedure.input(z.object({ id_or_slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiSurveysIdOrSlug: t.procedure
    .input(
      z.object({
        id_or_slug: z.string(),
        survey: z.object({
          title: z.string().meta({ description: 'Title of the survey' }).exactOptional(),
          survey_type_of: z
            .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
            .meta({ description: 'Survey category' })
            .exactOptional(),
          type_of: z
            .enum(['community_pulse', 'industry', 'fun', 'beta_testing'])
            .meta({ description: 'Survey category (alias of survey_type_of)' })
            .exactOptional(),
          active: z.boolean().meta({ description: 'Whether the survey is active' }).exactOptional(),
          display_title: z
            .boolean()
            .meta({ description: 'Whether to show the title to respondents' })
            .exactOptional(),
          allow_resubmission: z
            .boolean()
            .meta({ description: 'Whether users can submit multiple times' })
            .exactOptional(),
          daily_email_distributions: z
            .int32()
            .meta({ description: 'Daily email distributions count' })
            .exactOptional(),
          extra_email_context_paragraph: z
            .string()
            .nullable()
            .meta({ description: 'Optional context paragraph for emails' })
            .exactOptional(),
          target_response_count: z
            .int32()
            .meta({ description: 'Target response count' })
            .exactOptional(),
          target_completion_date: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Target completion date in the future' })
            .exactOptional(),
          polls: z
            .array(
              z.object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the poll to update, omit for new polls' })
                  .exactOptional(),
                prompt_markdown: z
                  .string()
                  .meta({ description: 'Question text in markdown' })
                  .exactOptional(),
                poll_type_of: z
                  .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
                  .meta({ description: 'Poll type' })
                  .exactOptional(),
                type_of: z
                  .enum(['single_choice', 'multiple_choice', 'scale', 'text_input'])
                  .meta({ description: 'Poll type (alias of poll_type_of)' })
                  .exactOptional(),
                position: z
                  .int32()
                  .meta({ description: 'Display order within survey' })
                  .exactOptional(),
                scale_min: z
                  .int32()
                  .meta({ description: 'Minimum value for scale polls' })
                  .exactOptional(),
                scale_max: z
                  .int32()
                  .meta({ description: 'Maximum value for scale polls' })
                  .exactOptional(),
                _destroy: z
                  .boolean()
                  .meta({ description: 'Set to true to destroy this poll' })
                  .exactOptional(),
                poll_options: z
                  .array(
                    z.object({
                      id: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ description: 'ID of the option to update, omit for new options' })
                        .exactOptional(),
                      markdown: z
                        .string()
                        .meta({ description: 'Option markdown text' })
                        .exactOptional(),
                      supplementary_text: z
                        .string()
                        .meta({ description: 'Optional supplementary text' })
                        .exactOptional(),
                      position: z
                        .int32()
                        .meta({ description: 'Display order within poll' })
                        .exactOptional(),
                      _destroy: z
                        .boolean()
                        .meta({ description: 'Set to true to destroy this option' })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      }),
    )
    .output(SurveyWithPollsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollVotes: t.procedure
    .input(
      z.object({
        id_or_slug: z.string(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        after: z.int().exactOptional(),
      }),
    )
    .output(z.array(PollVoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollTextResponses: t.procedure
    .input(
      z.object({
        id_or_slug: z.string(),
        per_page: z.int32().min(1).max(1000).default(30).exactOptional(),
        after: z.int().exactOptional(),
      }),
    )
    .output(z.array(PollTextResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .max(30)
          .meta({ examples: ['javascript'] }),
        pretty_name: z.string().nullable().exactOptional(),
        short_summary: z.string().nullable().exactOptional(),
        wiki_body_markdown: z.string().nullable().exactOptional(),
        supported: z.boolean().exactOptional(),
        bg_color_hex: z
          .string()
          .nullable()
          .meta({ examples: ['#1E90FF'] })
          .exactOptional(),
        text_color_hex: z
          .string()
          .nullable()
          .meta({ examples: ['#FFFFFF'] })
          .exactOptional(),
        context_note_instructions: z.string().nullable().exactOptional(),
      }),
    )
    .output(ExtendedTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsSupported: t.procedure.output(z.array(TagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiTagsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        pretty_name: z.string().nullable().exactOptional(),
        short_summary: z.string().nullable().exactOptional(),
        wiki_body_markdown: z.string().nullable().exactOptional(),
        supported: z.boolean().exactOptional(),
        bg_color_hex: z
          .string()
          .nullable()
          .meta({ examples: ['#1E90FF'] })
          .exactOptional(),
        text_color_hex: z
          .string()
          .nullable()
          .meta({ examples: ['#FFFFFF'] })
          .exactOptional(),
        context_note_instructions: z.string().nullable().exactOptional(),
      }),
    )
    .output(ExtendedTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsIdModerators: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['ben'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        tag_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tag_name: z.string(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        username: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsIdModerators: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['ben'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        tag_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tag_name: z.string(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        username: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrends: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(z.array(TrendSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsIdOrSlug: t.procedure
    .input(z.object({ id_or_slug: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsTrendIdOrSlugArticles: t.procedure
    .input(
      z.object({
        trend_id_or_slug: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(z.array(ArticleIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiUsersIdLimited: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersIdLimited: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiUsersIdSpam: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersIdSpam: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiUsersIdTrusted: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersIdTrusted: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiUsersIdBaseSubscriber: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdBaseSubscriber: t.procedure
    .input(z.object({ id: z.int32().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersSearch: t.procedure
    .input(z.object({ email: z.string() }))
    .output(ExtendedUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdUnpublish: t.procedure.input(z.object({ id: z.int32().min(1) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUsers: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsers: t.procedure.input(UserInviteParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUsersId: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAdminUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().exactOptional(),
        username: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        location: z.string().exactOptional(),
        website_url: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdEmail: t.procedure
    .input(z.object({ id: z.int(), email: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdStatus: t.procedure
    .input(z.object({ id: z.int(), status: z.string(), note: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdNotificationSettings: t.procedure
    .input(
      z.object({
        id: z.int(),
        notification_setting: z.object({
          email_newsletter: z.boolean().exactOptional(),
          email_digest_periodic: z.boolean().exactOptional(),
          email_comment_notifications: z.boolean().exactOptional(),
          email_follower_notifications: z.boolean().exactOptional(),
          email_mention_notifications: z.boolean().exactOptional(),
          email_unread_notifications: z.boolean().exactOptional(),
          email_badge_notifications: z.boolean().exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdMerge: t.procedure
    .input(z.object({ id: z.int(), merge_user_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdNotes: t.procedure.input(z.object({ user_id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUsersUserIdNotes: t.procedure
    .input(z.object({ user_id: z.int(), content: z.string(), reason: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdIdentities: t.procedure.input(z.object({ user_id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUsersUserIdIdentities: t.procedure
    .input(
      z.object({
        user_id: z.int(),
        provider: z.string(),
        uid: z.string(),
        username: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUsersUserIdIdentitiesId: t.procedure
    .input(z.object({ user_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdentitiesBulk: t.procedure
    .input(
      z.object({
        provider: z.string(),
        identities: z.array(
          z.object({
            user_id: z.int(),
            uid: z
              .string()
              .meta({
                description:
                  'Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).',
              }),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVideos: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(24).exactOptional(),
      }),
    )
    .output(z.array(VideoArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
