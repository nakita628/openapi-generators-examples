import { os } from '@orpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, JsonSuccessSchema, SavedSnippetSchema } from '../components'

export const getSavedSnippets = os
  .route({
    method: 'GET',
    path: '/saved_snippets',
    tags: ['drafts'],
    summary: 'Get all saved snippets',
    description:
      'Fetch all the saved snippets for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSavedSnippets = os
  .route({
    method: 'POST',
    path: '/saved_snippets',
    tags: ['drafts'],
    summary: 'Create a saved snippet',
    description:
      'Create a new saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSavedSnippetsSavedSnippetId = os
  .route({
    method: 'DELETE',
    path: '/saved_snippets/{saved_snippet_id}',
    tags: ['drafts'],
    summary: 'Delete a saved snippet',
    description: 'Delete a saved snippet.\n\n**Changes**: New in Zulip 10.0 (feature level 297).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      saved_snippet_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSavedSnippetsSavedSnippetId = os
  .route({
    method: 'PATCH',
    path: '/saved_snippets/{saved_snippet_id}',
    tags: ['drafts'],
    summary: 'Edit a saved snippet',
    description:
      'Edit a saved snippet for the current user.\n\n**Changes**: New in Zulip 10.0 (feature level 368).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      saved_snippet_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
