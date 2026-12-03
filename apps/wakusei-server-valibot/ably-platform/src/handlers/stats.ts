import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['Stats'],
    summary: 'Retrieve usage statistics for an application',
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      start: v.optional(v.string()),
      limit: v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      end: v.optional(v.optional(v.string(), 'now')),
      direction: v.optional(v.optional(v.picklist(['forwards', 'backwards']), 'backwards')),
      unit: v.optional(v.optional(v.picklist(['minute', 'hour', 'day', 'month']), 'minute')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
