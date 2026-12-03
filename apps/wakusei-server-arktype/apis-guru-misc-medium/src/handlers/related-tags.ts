import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRelatedTagsTag = os
  .route({
    method: 'GET',
    path: '/related_tags/{tag}',
    tags: ['Misc'],
    summary: 'Get Related Tags',
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
  })
  .input(type({ tag: type('string') }))
  .output(type({ 'given_tag?': 'string', 'related_tags?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
