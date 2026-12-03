import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLatestpostsTopicSlug = os
  .route({
    method: 'GET',
    path: '/latestposts/{topic_slug}',
    tags: ['Misc'],
    summary: 'Get Latest Posts',
    description:
      'Returns a list of latest posts (`article_ids`) for a topic/niche (as classified by the Medium platform). Example of a topic/niche can be:\n* blockchain\n* relationships\n* mental-health, etc …\n\nThese are known as `topic_slugs`. At any given moment, this endpoint will return a list of 25 articles (`article_ids`).\n',
  })
  .input(
    v.object({
      topic_slug: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
    }),
  )
  .output(
    v.partial(
      v.object({
        latestposts: v.array(v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
