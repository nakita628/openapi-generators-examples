import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRelatedTagsTag = os
  .route({
    method: 'GET',
    path: '/related_tags/{tag}',
    tags: ['Misc'],
    summary: 'Get Related Tags',
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
  })
  .input(v.object({ tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }))
  .output(
    v.partial(
      v.object({
        given_tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
        related_tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['cryptocurrency'] }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
