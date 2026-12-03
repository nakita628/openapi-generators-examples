import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      topic_slug: z.string().meta({ examples: ['relationships'] }),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      top_writers: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
