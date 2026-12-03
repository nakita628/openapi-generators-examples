import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTopfeedsTagMode = os
  .route({
    method: 'GET',
    path: '/topfeeds/{tag}/{mode}',
    tags: ['Misc'],
    summary: 'Get Topfeeds',
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
  })
  .input(
    v.object({
      tag: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
      mode: v.pipe(v.string(), v.metadata({ examples: ['new'] })),
      after: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ examples: [10], default: 0 }),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ examples: [20], default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        topfeeds: v.array(v.pipe(v.string(), v.metadata({ examples: ['b2076afc4930'] }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
