import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      market: MarketSchema,
      start: z.iso.date().exactOptional(),
      end: z.iso.date().exactOptional(),
      timezone: z.literal('UTC').exactOptional(),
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
    z.object({
      markets: z.string().exactOptional(),
      time: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(ClockRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
