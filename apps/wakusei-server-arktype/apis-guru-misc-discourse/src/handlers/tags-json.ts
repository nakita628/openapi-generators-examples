import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTagsJson = os
  .route({
    method: 'GET',
    path: '/tags.json',
    tags: ['Tags'],
    summary: 'Get a list of tags',
    successDescription: 'notifications',
  })
  .output(
    type({
      'extras?': type({ 'categories?': 'unknown[]' }),
      'tags?': type(
        type({
          'count?': 'number.integer',
          'id?': 'string',
          'pm_count?': 'number.integer',
          'target_tag?': 'string | null',
          'text?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
