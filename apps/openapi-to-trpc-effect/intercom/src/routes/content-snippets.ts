import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSnippetListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContentSnippets: t.procedure
    .input(Schema.toStandardSchemaV1(ContentSnippetCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ContentSnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSnippetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSnippetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContentSnippetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The title of the content snippet.',
              jsonSchemaExamples: ['How to reset your password'],
            }),
          ),
          json_blocks: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
              jsonSchemaExamples: [
                [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
              ],
            }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
              jsonSchemaExamples: ['## Updated heading\n\nNew content.\n'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale of the content snippet.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          audience_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
          ai_chatbot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the content snippet should be available for AI Chatbot (Fin).',
              jsonSchemaExamples: [true],
            }),
          ),
          ai_copilot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the content snippet should be available for AI Copilot.',
              jsonSchemaExamples: [true],
            }),
          ),
          ai_sales_agent_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the content snippet should be available for AI Sales Agent.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContentSnippetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContentSnippetsContentSnippetIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_snippet_id: Schema.String,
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
  deleteContentSnippetsContentSnippetIdTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_snippet_id: Schema.String,
          id: Schema.String,
          admin_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
