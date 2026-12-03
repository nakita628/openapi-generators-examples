import { os } from '@orpc/server'
import * as v from 'valibot'
import { CalendarReleaseTypeSchema } from '../components'

export const getFeedV3CalendarRadarrIcs = os
  .route({
    method: 'GET',
    path: '/feed/v3/calendar/radarr.ics',
    tags: ['CalendarFeed'],
    successStatus: 204,
  })
  .input(
    v.object({
      pastDays: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '7',
          ),
          v.metadata({ default: 7 }),
        ),
      ),
      futureDays: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '28',
          ),
          v.metadata({ default: 28 }),
        ),
      ),
      tags: v.optional(v.optional(v.string(), '')),
      unmonitored: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      releaseTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CalendarReleaseTypeSchema),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
