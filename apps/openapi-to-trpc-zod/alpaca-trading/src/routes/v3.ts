import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClockRespSchema, MarketSchema, PublicCalendarRespSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3CalendarMarket: t.procedure
    .input(
      z.object({
        market: MarketSchema,
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        timezone: z.literal('UTC').exactOptional(),
      }),
    )
    .output(PublicCalendarRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Clock: t.procedure
    .input(
      z.object({
        markets: z.string().exactOptional(),
        time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ClockRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
