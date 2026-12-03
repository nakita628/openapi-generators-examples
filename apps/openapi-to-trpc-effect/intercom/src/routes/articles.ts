import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticles: t.procedure
    .input(Schema.toStandardSchemaV1(CreateArticleRequestSchema))
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ article_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesArticleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The title of the article. For multilingual articles, this will be the title of the default language's content.",
              jsonSchemaExamples: ['Thanks for everything'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the article. For multilingual articles, this will be the description of the default language's content.",
              jsonSchemaExamples: ['Description of the Article'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
              jsonSchemaExamples: ['<p>This is the body in html</p>'],
            }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
              jsonSchemaExamples: ['## Updated heading\n\nNew content.\n'],
            }),
          ),
          author_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
              jsonSchemaExamples: [1295],
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['published', 'draft']).annotate({
              description:
                "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
              jsonSchemaExamples: ['draft'],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
              jsonSchemaExamples: ['18'],
            }),
          ),
          parent_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
              jsonSchemaExamples: [[18, 19]],
            }),
          ),
          translated_content: Schema.optionalKey(ArticleTranslatedContentSchema),
          folder_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The ID of the folder to place this article in, or null to remove it from its folder.',
              jsonSchemaExamples: [6],
            }),
          ),
          audience_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
          ai_chatbot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
              jsonSchemaExamples: [true],
            }),
          ),
          ai_copilot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
              jsonSchemaExamples: [true],
            }),
          ),
          ai_sales_agent_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
              jsonSchemaExamples: [true],
            }),
          ),
          scheduled_publish_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
              jsonSchemaExamples: ['2026-12-31T09:00:00Z'],
            }),
          ),
          scheduled_unpublish_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
              jsonSchemaExamples: ['2026-12-31T17:00:00Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArticlesArticleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ article_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(DeletedArticleObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesIdDraft: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The title of the article. For multilingual articles, this will be the title of the default language's content.",
              jsonSchemaExamples: ['Thanks for everything'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the article. For multilingual articles, this will be the description of the default language's content.",
              jsonSchemaExamples: ['Description of the Article'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
              jsonSchemaExamples: ['<p>This is the body in html</p>'],
            }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
              jsonSchemaExamples: ['## Updated heading\n\nNew content.\n'],
            }),
          ),
          author_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
              jsonSchemaExamples: [1295],
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['published', 'draft']).annotate({
              description:
                "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
              jsonSchemaExamples: ['draft'],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
              jsonSchemaExamples: ['18'],
            }),
          ),
          parent_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
              jsonSchemaExamples: [[18, 19]],
            }),
          ),
          translated_content: Schema.optionalKey(ArticleTranslatedContentSchema),
          folder_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The ID of the folder to place this article in, or null to remove it from its folder.',
              jsonSchemaExamples: [6],
            }),
          ),
          audience_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
          ai_chatbot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
              jsonSchemaExamples: [true],
            }),
          ),
          ai_copilot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
              jsonSchemaExamples: [true],
            }),
          ),
          ai_sales_agent_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
              jsonSchemaExamples: [true],
            }),
          ),
          scheduled_publish_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
              jsonSchemaExamples: ['2026-12-31T09:00:00Z'],
            }),
          ),
          scheduled_unpublish_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
              jsonSchemaExamples: ['2026-12-31T17:00:00Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesIdDraftPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          locales: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
              jsonSchemaExamples: [['en', 'fr']],
            }),
          ),
          author_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
              jsonSchemaExamples: [1295],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesArticleIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.Number.check(Schema.isInt()),
          id: Schema.String.annotate({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            jsonSchemaExamples: ['7522907'],
          }),
          admin_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArticlesArticleIdTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ article_id: Schema.Number.check(Schema.isInt()), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleVersionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.Number.check(Schema.isInt()),
          id: Schema.String,
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phrase: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          state: Schema.Literals(['published', 'draft', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('published')),
          ),
          help_center_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          highlight: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
