import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'saved_snippets?': type(SavedSnippetSchema)
          .array()
          .describe(
            "An array of dictionaries containing data on all of the current user's\nsaved snippets.\n",
          ),
        '+': 'reject',
      }),
    ),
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'saved_snippet_id?': type('number.integer').describe(
          'The unique ID of the saved snippet created.\n',
        ),
        '+': 'reject',
      }),
    ),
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
    type({
      saved_snippet_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      saved_snippet_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
