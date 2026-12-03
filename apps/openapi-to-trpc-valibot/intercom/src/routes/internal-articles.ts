import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
        }),
      ),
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
    .input(v.object({ internal_article_id: v.pipe(v.number(), v.integer()) }))
    .output(InternalArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInternalArticlesInternalArticleId: t.procedure
    .input(
      v.object({
        internal_article_id: v.pipe(v.number(), v.integer()),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the article.'),
            v.metadata({ examples: ['Thanks for everything'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
            ),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
            ),
            v.metadata({ examples: ['## Updated\n\nNew content.\n'] }),
          ),
        ),
        json_blocks: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description(
              'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the article. If omitted, the existing locale is kept.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the author of the article.'),
            v.metadata({ examples: [1295] }),
          ),
        ),
        owner_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the author of the article.'),
            v.metadata({ examples: [1295] }),
          ),
        ),
        folder_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the internal article should be available for AI Chatbot (Fin).'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the internal article should be available for AI Copilot.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the internal article should be available for AI Sales Agent.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(InternalArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInternalArticlesInternalArticleId: t.procedure
    .input(v.object({ internal_article_id: v.pipe(v.number(), v.integer()) }))
    .output(DeletedInternalArticleObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalArticlesInternalArticleIdTags: t.procedure
    .input(
      v.object({
        internal_article_id: v.pipe(v.number(), v.integer()),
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
  deleteInternalArticlesInternalArticleIdTagsId: t.procedure
    .input(
      v.object({
        internal_article_id: v.pipe(v.number(), v.integer()),
        id: v.string(),
        admin_id: v.optional(v.string()),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalArticlesSearch: t.procedure
    .input(
      v.partial(
        v.object({
          folder_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
        }),
      ),
    )
    .output(InternalArticleSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
