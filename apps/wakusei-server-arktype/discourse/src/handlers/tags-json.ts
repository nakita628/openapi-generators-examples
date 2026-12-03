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
      'tags?': type(
        type({
          'id?': 'number.integer',
          'text?': 'string',
          'name?': 'string',
          'count?': 'number.integer',
          'pm_count?': 'number.integer',
          'target_tag?': 'string | null',
        }),
      ).array(),
      'extras?': type({ 'categories?': 'unknown[]' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
