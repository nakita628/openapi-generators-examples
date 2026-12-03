import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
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
    .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
    .output(ContentSnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContentSnippetsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['123'] }),
        title: z
          .string()
          .max(255)
          .meta({
            description: 'The title of the content snippet.',
            examples: ['How to reset your password'],
          })
          .exactOptional(),
        json_blocks: z
          .array(z.object({}))
          .meta({
            description:
              'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
            examples: [
              [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
            ],
          })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({
            description:
              'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
            examples: ['## Updated heading\n\nNew content.\n'],
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale of the content snippet.', examples: ['en'] })
          .exactOptional(),
        audience_ids: z
          .array(z.int())
          .nullable()
          .meta({
            description:
              'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
            examples: [[1, 2]],
          })
          .exactOptional(),
        ai_chatbot_availability: z
          .boolean()
          .meta({
            description: 'Whether the content snippet should be available for AI Chatbot (Fin).',
            examples: [true],
          })
          .exactOptional(),
        ai_copilot_availability: z
          .boolean()
          .meta({
            description: 'Whether the content snippet should be available for AI Copilot.',
            examples: [true],
          })
          .exactOptional(),
        ai_sales_agent_availability: z
          .boolean()
          .meta({
            description: 'Whether the content snippet should be available for AI Sales Agent.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(ContentSnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContentSnippetsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContentSnippetsContentSnippetIdTags: t.procedure
    .input(
      z.object({
        content_snippet_id: z.string(),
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
  deleteContentSnippetsContentSnippetIdTagsId: t.procedure
    .input(
      z.object({
        content_snippet_id: z.string(),
        id: z.string(),
        admin_id: z.string().exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
