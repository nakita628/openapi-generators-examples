import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, JsonSuccessSchema, SavedSnippetSchema } from '../components'

const t = initTRPC.create()

export const savedSnippetsRouter = t.router({
  getSavedSnippets: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              saved_snippets: v.pipe(
                v.array(SavedSnippetSchema),
                v.description(
                  "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
                ),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSavedSnippets: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              saved_snippet_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The unique ID of the saved snippet created.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '', saved_snippet_id: 1 }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSavedSnippetsSavedSnippetId: t.procedure
    .input(v.object({ saved_snippet_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSavedSnippetsSavedSnippetId: t.procedure
    .input(v.object({ saved_snippet_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
