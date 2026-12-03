import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.maxValue(250)),
        }),
      ),
    )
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
    .input(v.object({ article_id: v.pipe(v.number(), v.integer()) }))
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesArticleId: t.procedure
    .input(
      v.object({
        article_id: v.pipe(v.number(), v.integer()),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The title of the article. For multilingual articles, this will be the title of the default language's content.",
            ),
            v.metadata({ examples: ['Thanks for everything'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the article. For multilingual articles, this will be the description of the default language's content.",
            ),
            v.metadata({ examples: ['Description of the Article'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
            ),
            v.metadata({ examples: ['<p>This is the body in html</p>'] }),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
            ),
            v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
            ),
            v.metadata({ examples: [1295] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['published', 'draft']),
            v.description(
              "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
            ),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
            ),
            v.metadata({ examples: ['18'] }),
          ),
        ),
        parent_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
            ),
            v.metadata({ examples: [[18, 19]] }),
          ),
        ),
        translated_content: v.optional(ArticleTranslatedContentSchema),
        folder_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the folder to place this article in, or null to remove it from its folder.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        scheduled_publish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
          ),
        ),
        scheduled_unpublish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
          ),
        ),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArticlesArticleId: t.procedure
    .input(v.object({ article_id: v.pipe(v.number(), v.integer()) }))
    .output(DeletedArticleObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesIdDraft: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesIdDraft: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The title of the article. For multilingual articles, this will be the title of the default language's content.",
            ),
            v.metadata({ examples: ['Thanks for everything'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the article. For multilingual articles, this will be the description of the default language's content.",
            ),
            v.metadata({ examples: ['Description of the Article'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
            ),
            v.metadata({ examples: ['<p>This is the body in html</p>'] }),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
            ),
            v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
            ),
            v.metadata({ examples: [1295] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['published', 'draft']),
            v.description(
              "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
            ),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
            ),
            v.metadata({ examples: ['18'] }),
          ),
        ),
        parent_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
            ),
            v.metadata({ examples: [[18, 19]] }),
          ),
        ),
        translated_content: v.optional(ArticleTranslatedContentSchema),
        folder_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the folder to place this article in, or null to remove it from its folder.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        scheduled_publish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
          ),
        ),
        scheduled_unpublish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
          ),
        ),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesIdDraftPublish: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        locales: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
            ),
            v.metadata({ examples: [['en', 'fr']] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
            ),
            v.metadata({ examples: [1295] }),
          ),
        ),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesArticleIdTags: t.procedure
    .input(
      v.object({
        article_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the tag to apply, as given by Intercom.'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArticlesArticleIdTagsId: t.procedure
    .input(v.object({ article_id: v.pipe(v.number(), v.integer()), id: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersions: t.procedure
    .input(
      v.object({
        article_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        locale: v.optional(v.string()),
      }),
    )
    .output(ArticleVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersionsId: t.procedure
    .input(
      v.object({
        article_id: v.pipe(v.number(), v.integer()),
        id: v.string(),
        locale: v.optional(v.string()),
      }),
    )
    .output(ArticleVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesSearch: t.procedure
    .input(
      v.object({
        phrase: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        state: v.optional(v.picklist(['published', 'draft', 'all']), 'published'),
        help_center_id: v.optional(v.pipe(v.number(), v.integer())),
        highlight: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ArticleSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
