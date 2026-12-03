import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      topic_slug: v.pipe(v.string(), v.metadata({ examples: ['relationships'] })),
      count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        top_writers: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
