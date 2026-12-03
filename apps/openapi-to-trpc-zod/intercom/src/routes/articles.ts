import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArticleListSchema,
  ArticleSchema,
  ArticleSearchResponseSchema,
  ArticleTranslatedContentSchema,
  ArticleVersionListSchema,
  ArticleVersionSchema,
  CreateArticleRequestSchema,
  DeletedArticleObjectSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const articlesRouter = t.router({
  getArticles: t.procedure
    .input(z.object({ page: z.int().exactOptional(), per_page: z.int().max(250).exactOptional() }))
    .output(ArticleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticles: t.procedure
    .input(CreateArticleRequestSchema)
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleId: t.procedure
    .input(z.object({ article_id: z.int() }))
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesArticleId: t.procedure
    .input(
      z.object({
        article_id: z.int(),
        title: z
          .string()
          .meta({
            description:
              "The title of the article. For multilingual articles, this will be the title of the default language's content.",
            examples: ['Thanks for everything'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "The description of the article. For multilingual articles, this will be the description of the default language's content.",
            examples: ['Description of the Article'],
          })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description:
              "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
            examples: ['<p>This is the body in html</p>'],
          })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({
            description:
              "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
            examples: ['## Updated heading\n\nNew content.\n'],
          })
          .exactOptional(),
        author_id: z
          .int()
          .meta({
            description:
              "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
            examples: [1295],
          })
          .exactOptional(),
        state: z
          .enum(['published', 'draft'])
          .meta({
            description:
              "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
            examples: ['draft'],
          })
          .exactOptional(),
        parent_id: z
          .string()
          .nullable()
          .meta({
            description:
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
            examples: ['18'],
          })
          .exactOptional(),
        parent_ids: z
          .array(z.int())
          .meta({
            description:
              'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
            examples: [[18, 19]],
          })
          .exactOptional(),
        translated_content: ArticleTranslatedContentSchema.exactOptional(),
        folder_id: z
          .int()
          .nullable()
          .meta({
            description:
              'The ID of the folder to place this article in, or null to remove it from its folder.',
            examples: [6],
          })
          .exactOptional(),
        audience_ids: z
          .array(z.int())
          .nullable()
          .meta({
            description:
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            examples: [[1, 2]],
          })
          .exactOptional(),
        ai_chatbot_availability: z
          .boolean()
          .meta({
            description:
              "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
            examples: [true],
          })
          .exactOptional(),
        ai_copilot_availability: z
          .boolean()
          .meta({
            description:
              "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
            examples: [true],
          })
          .exactOptional(),
        ai_sales_agent_availability: z
          .boolean()
          .meta({
            description:
              "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
            examples: [true],
          })
          .exactOptional(),
        scheduled_publish_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T09:00:00Z'],
          })
          .exactOptional(),
        scheduled_unpublish_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T17:00:00Z'],
          })
          .exactOptional(),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArticlesArticleId: t.procedure
    .input(z.object({ article_id: z.int() }))
    .output(DeletedArticleObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesIdDraft: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesIdDraft: t.procedure
    .input(
      z.object({
        id: z.int(),
        title: z
          .string()
          .meta({
            description:
              "The title of the article. For multilingual articles, this will be the title of the default language's content.",
            examples: ['Thanks for everything'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "The description of the article. For multilingual articles, this will be the description of the default language's content.",
            examples: ['Description of the Article'],
          })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description:
              "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
            examples: ['<p>This is the body in html</p>'],
          })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({
            description:
              "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
            examples: ['## Updated heading\n\nNew content.\n'],
          })
          .exactOptional(),
        author_id: z
          .int()
          .meta({
            description:
              "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
            examples: [1295],
          })
          .exactOptional(),
        state: z
          .enum(['published', 'draft'])
          .meta({
            description:
              "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
            examples: ['draft'],
          })
          .exactOptional(),
        parent_id: z
          .string()
          .nullable()
          .meta({
            description:
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
            examples: ['18'],
          })
          .exactOptional(),
        parent_ids: z
          .array(z.int())
          .meta({
            description:
              'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
            examples: [[18, 19]],
          })
          .exactOptional(),
        translated_content: ArticleTranslatedContentSchema.exactOptional(),
        folder_id: z
          .int()
          .nullable()
          .meta({
            description:
              'The ID of the folder to place this article in, or null to remove it from its folder.',
            examples: [6],
          })
          .exactOptional(),
        audience_ids: z
          .array(z.int())
          .nullable()
          .meta({
            description:
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            examples: [[1, 2]],
          })
          .exactOptional(),
        ai_chatbot_availability: z
          .boolean()
          .meta({
            description:
              "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
            examples: [true],
          })
          .exactOptional(),
        ai_copilot_availability: z
          .boolean()
          .meta({
            description:
              "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
            examples: [true],
          })
          .exactOptional(),
        ai_sales_agent_availability: z
          .boolean()
          .meta({
            description:
              "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
            examples: [true],
          })
          .exactOptional(),
        scheduled_publish_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T09:00:00Z'],
          })
          .exactOptional(),
        scheduled_unpublish_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T17:00:00Z'],
          })
          .exactOptional(),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesIdDraftPublish: t.procedure
    .input(
      z.object({
        id: z.int(),
        locales: z
          .array(z.string())
          .meta({
            description:
              'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
            examples: [['en', 'fr']],
          })
          .exactOptional(),
        author_id: z
          .int()
          .meta({
            description:
              'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
            examples: [1295],
          })
          .exactOptional(),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesArticleIdTags: t.procedure
    .input(
      z.object({
        article_id: z.int(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            examples: ['7522907'],
          }),
        admin_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
            examples: ['1234'],
          })
          .exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArticlesArticleIdTagsId: t.procedure
    .input(z.object({ article_id: z.int(), id: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersions: t.procedure
    .input(
      z.object({
        article_id: z.int(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        locale: z.string().exactOptional(),
      }),
    )
    .output(ArticleVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersionsId: t.procedure
    .input(z.object({ article_id: z.int(), id: z.string(), locale: z.string().exactOptional() }))
    .output(ArticleVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesSearch: t.procedure
    .input(
      z.object({
        phrase: z.string().max(500).exactOptional(),
        state: z.enum(['published', 'draft', 'all']).default('published').exactOptional(),
        help_center_id: z.int().exactOptional(),
        highlight: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(ArticleSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
