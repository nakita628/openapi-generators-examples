import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      story_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': StoryResponseSchema }))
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
    type({
      story_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': StoryBaseSchema,
    }),
  )
  .output(type({ 'data?': StoryResponseSchema }))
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
    type({
      story_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
