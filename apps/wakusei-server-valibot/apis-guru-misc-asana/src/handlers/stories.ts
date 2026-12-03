import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmptyResponseSchema, StoryBaseSchema, StoryResponseSchema } from '../components'

export const getStoriesStoryGid = os
  .route({
    method: 'GET',
    path: '/stories/{story_gid}',
    tags: ['Stories'],
    summary: 'Get a story',
    description: 'Returns the full record for a single story.',
    successDescription: 'Successfully retrieved the specified story.',
  })
  .input(
    v.object({
      story_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: StoryResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStoriesStoryGid = os
  .route({
    method: 'PUT',
    path: '/stories/{story_gid}',
    tags: ['Stories'],
    summary: 'Update a story',
    description:
      'Updates the story and returns the full record for the updated story. Only comment stories can have their text updated, and only comment stories and attachment stories can be pinned. Only one of `text` and `html_text` can be specified.',
    successDescription: 'Successfully retrieved the specified story.',
  })
  .input(
    v.object({
      story_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(StoryBaseSchema),
    }),
  )
  .output(v.partial(v.object({ data: StoryResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoriesStoryGid = os
  .route({
    method: 'DELETE',
    path: '/stories/{story_gid}',
    tags: ['Stories'],
    summary: 'Delete a story',
    description:
      'Deletes a story. A user can only delete stories they have created.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified story.',
  })
  .input(
    v.object({
      story_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
