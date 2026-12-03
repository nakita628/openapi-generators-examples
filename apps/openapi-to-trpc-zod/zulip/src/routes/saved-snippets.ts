import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, JsonSuccessSchema, SavedSnippetSchema } from '../components'

const t = initTRPC.create()

export const savedSnippetsRouter = t.router({
  getSavedSnippets: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            saved_snippets: z
              .array(SavedSnippetSchema)
              .meta({
                description:
                  "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                saved_snippets: [
                  {
                    id: 1,
                    title: 'Example',
                    content: 'Welcome to the organization.',
                    date_created: 1681662420,
                  },
                ],
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSavedSnippets: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            saved_snippet_id: z
              .int()
              .meta({ description: 'The unique ID of the saved snippet created.\n' })
              .exactOptional(),
          })
          .meta({ examples: [{ result: 'success', msg: '', saved_snippet_id: 1 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSavedSnippetsSavedSnippetId: t.procedure
    .input(z.object({ saved_snippet_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSavedSnippetsSavedSnippetId: t.procedure
    .input(z.object({ saved_snippet_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
