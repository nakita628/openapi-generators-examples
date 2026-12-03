import { os } from '@orpc/server'
import * as v from 'valibot'
import { ClockRespSchema, MarketSchema, PublicCalendarRespSchema } from '../components'

export const getV3CalendarMarket = os
  .route({
    method: 'GET',
    path: '/v3/calendar/{market}',
    tags: ['Calendar'],
    summary: 'Get Market Calendar',
    description: 'This endpoint returns the market calendar.',
  })
  .input(
    v.object({
      market: MarketSchema,
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      timezone: v.optional(v.literal('UTC')),
    }),
  )
  .output(PublicCalendarRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Clock = os
  .route({
    method: 'GET',
    path: '/v3/clock',
    tags: ['Calendar'],
    summary: 'Get Market Clock',
    description:
      "This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc.\n",
  })
  .input(
    v.object({
      markets: v.optional(v.string()),
      time: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(ClockRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
