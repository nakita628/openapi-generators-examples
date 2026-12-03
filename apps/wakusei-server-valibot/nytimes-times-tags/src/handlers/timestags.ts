import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTimestags = os
  .route({ method: 'GET', path: '/timestags', successDescription: 'An array of tags' })
  .input(
    v.object({
      query: v.string(),
      filter: v.optional(v.picklist(['Des', 'Geo', 'Org', 'Per'])),
      max: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(v.array(v.array(v.string())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
