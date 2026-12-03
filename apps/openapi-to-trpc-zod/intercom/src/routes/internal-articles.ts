import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(InternalArticleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalArticles: t.procedure
    .input(CreateInternalArticleRequestSchema)
    .output(InternalArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalArticlesInternalArticleId: t.procedure
    .input(z.object({ internal_article_id: z.int() }))
    .output(InternalArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInternalArticlesInternalArticleId: t.procedure
    .input(
      z.object({
        internal_article_id: z.int(),
        title: z
          .string()
          .meta({ description: 'The title of the article.', examples: ['Thanks for everything'] })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description:
              'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
          })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({
            description:
              'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
            examples: ['## Updated\n\nNew content.\n'],
          })
          .exactOptional(),
        json_blocks: z
          .array(z.object({}))
          .meta({
            description:
              'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description: 'The locale of the article. If omitted, the existing locale is kept.',
            examples: ['en'],
          })
          .exactOptional(),
        author_id: z
          .int()
          .meta({ description: 'The id of the author of the article.', examples: [1295] })
          .exactOptional(),
        owner_id: z
          .int()
          .meta({ description: 'The id of the author of the article.', examples: [1295] })
          .exactOptional(),
        folder_id: z
          .int()
          .nullable()
          .meta({
            description:
              'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
            examples: [6],
          })
          .exactOptional(),
        audience_ids: z
          .array(z.int())
          .nullable()
          .meta({
            description:
              'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
            examples: [[1, 2]],
          })
          .exactOptional(),
        ai_chatbot_availability: z
          .boolean()
          .meta({
            description: 'Whether the internal article should be available for AI Chatbot (Fin).',
            examples: [true],
          })
          .exactOptional(),
        ai_copilot_availability: z
          .boolean()
          .meta({
            description: 'Whether the internal article should be available for AI Copilot.',
            examples: [true],
          })
          .exactOptional(),
        ai_sales_agent_availability: z
          .boolean()
          .meta({
            description: 'Whether the internal article should be available for AI Sales Agent.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(InternalArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInternalArticlesInternalArticleId: t.procedure
    .input(z.object({ internal_article_id: z.int() }))
    .output(DeletedInternalArticleObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalArticlesInternalArticleIdTags: t.procedure
    .input(
      z.object({
        internal_article_id: z.int(),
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
  deleteInternalArticlesInternalArticleIdTagsId: t.procedure
    .input(
      z.object({
        internal_article_id: z.int(),
        id: z.string(),
        admin_id: z.string().exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalArticlesSearch: t.procedure
    .input(
      z.object({
        folder_id: z.int().exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(InternalArticleSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
