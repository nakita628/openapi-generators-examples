import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInternalArticleRequestSchema,
  DeletedInternalArticleObjectSchema,
  InternalArticleListSchema,
  InternalArticleSchema,
  InternalArticleSearchResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const internalArticlesRouter = t.router({
  getInternalArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [50] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalArticleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalArticles: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInternalArticleRequestSchema))
    .output(Schema.toStandardSchemaV1(InternalArticleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalArticlesInternalArticleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ internal_article_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInternalArticlesInternalArticleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_article_id: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title of the article.',
              jsonSchemaExamples: ['Thanks for everything'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
            }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
              jsonSchemaExamples: ['## Updated\n\nNew content.\n'],
            }),
          ),
          json_blocks: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale of the article. If omitted, the existing locale is kept.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          author_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the author of the article.',
              jsonSchemaExamples: [1295],
            }),
          ),
          owner_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the author of the article.',
              jsonSchemaExamples: [1295],
            }),
          ),
          folder_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
              jsonSchemaExamples: [6],
            }),
          ),
          audience_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
          ai_chatbot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the internal article should be available for AI Chatbot (Fin).',
              jsonSchemaExamples: [true],
            }),
          ),
          ai_copilot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the internal article should be available for AI Copilot.',
              jsonSchemaExamples: [true],
            }),
          ),
          ai_sales_agent_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the internal article should be available for AI Sales Agent.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalArticleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInternalArticlesInternalArticleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ internal_article_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedInternalArticleObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalArticlesInternalArticleIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_article_id: Schema.Number.check(Schema.isInt()),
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
  deleteInternalArticlesInternalArticleIdTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_article_id: Schema.Number.check(Schema.isInt()),
          id: Schema.String,
          admin_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalArticlesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalArticleSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
