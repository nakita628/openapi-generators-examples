import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      story_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: StoryResponseSchema.exactOptional() }))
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
    z.object({
      story_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: StoryBaseSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: StoryResponseSchema.exactOptional() }))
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
    z.object({
      story_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
