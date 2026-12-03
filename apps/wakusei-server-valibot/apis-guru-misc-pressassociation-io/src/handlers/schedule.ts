import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSchedule = os
  .route({
    method: 'GET',
    path: '/schedule',
    tags: ['Schedule'],
    summary: 'Schedule Collection',
    description:
      'The schedule endpoint produces a linear TV schedule for a given channel and date range.\n\n - The date range supplied must be no larger than 21 days.\n - If no end data is passed the API will default to start date + 24 hours.',
  })
  .input(
    v.object({
      channelId: v.string(),
      start: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
      end: v.optional(v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00')),
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
