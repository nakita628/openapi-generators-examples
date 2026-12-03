import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ContentSnippetCreateRequestSchema,
  ContentSnippetListSchema,
  ContentSnippetSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const contentSnippetsRouter = t.router({
  getContentSnippets: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        }),
      ),
    )
    .output(ContentSnippetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContentSnippets: t.procedure
    .input(ContentSnippetCreateRequestSchema)
    .output(ContentSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSnippetsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .output(ContentSnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContentSnippetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The title of the content snippet.'),
            v.metadata({ examples: ['How to reset your password'] }),
          ),
        ),
        json_blocks: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description(
              'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
            ),
            v.metadata({
              examples: [
                [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
              ],
            }),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
            ),
            v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the content snippet.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the content snippet should be available for AI Chatbot (Fin).'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the content snippet should be available for AI Copilot.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the content snippet should be available for AI Sales Agent.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(ContentSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContentSnippetsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContentSnippetsContentSnippetIdTags: t.procedure
    .input(
      v.object({
        content_snippet_id: v.string(),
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
  deleteContentSnippetsContentSnippetIdTagsId: t.procedure
    .input(
      v.object({
        content_snippet_id: v.string(),
        id: v.string(),
        admin_id: v.optional(v.string()),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
