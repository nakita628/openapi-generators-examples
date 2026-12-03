import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getglobaltimeRouter = t.router({
  getGetglobaltime: t.procedure
    .input(v.object({ license: v.string(), locale: v.string() }))
    .output(
      v.partial(
        v.object({
          ClockTime: v.string(),
          Code: v.string(),
          Credits: v.string(),
          CurrentDate: v.string(),
          CurrentTime: v.string(),
          Day: v.string(),
          Hour: v.string(),
          Locale: v.string(),
          Minute: v.string(),
          Month: v.string(),
          MonthNumber: v.string(),
          Second: v.string(),
          TimeStamp: v.string(),
          Weekday: v.string(),
          Year: v.string(),
          Zone: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
