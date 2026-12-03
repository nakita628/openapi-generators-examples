import { os } from '@orpc/server'
import * as z from 'zod'

export const getRelatedTagsTag = os
  .route({
    method: 'GET',
    path: '/related_tags/{tag}',
    tags: ['Misc'],
    summary: 'Get Related Tags',
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
  })
  .input(z.object({ tag: z.string().meta({ examples: ['blockchain'] }) }))
  .output(
    z.object({
      given_tag: z
        .string()
        .meta({ examples: ['blockchain'] })
        .exactOptional(),
      related_tags: z.array(z.string().meta({ examples: ['cryptocurrency'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
