import { os } from '@orpc/server'
import * as z from 'zod'

export const getLatestpostsTopicSlug = os
  .route({
    method: 'GET',
    path: '/latestposts/{topic_slug}',
    tags: ['Misc'],
    summary: 'Get Latest Posts',
    description:
      'Returns a list of latest posts (`article_ids`) for a topic/niche (as classified by the Medium platform). Example of a topic/niche can be:\n* blockchain\n* relationships\n* mental-health, etc …\n\nThese are known as `topic_slugs`. At any given moment, this endpoint will return a list of 25 articles (`article_ids`).\n',
  })
  .input(z.object({ topic_slug: z.string().meta({ examples: ['artificial-intelligence'] }) }))
  .output(
    z.object({
      latestposts: z.array(z.string().meta({ examples: ['67fa62fc1971'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
