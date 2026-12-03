import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTopWriterTopicSlug = os
  .route({
    method: 'GET',
    path: '/top_writer/{topic_slug}',
    tags: ['Misc'],
    summary: 'Get Top Writers',
    description:
      'Returns a list of top writers (`user_ids`) within a particular topic/niche (`topic_slug`). \ne.g. \n- blockchain\n- relationships\n- artificial-intelligence, etc ...\n\n**Note:** You can use optional `count` query parameter to limit the number of results.  The maximum number of top writers within a topic/niche will be 250.\n',
  })
  .input(
    type({
      topic_slug: type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'top_writers?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
