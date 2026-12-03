import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getglobaltimeRouter = t.router({
  getGetglobaltime: t.procedure
    .input(z.object({ license: z.string(), locale: z.string() }))
    .output(
      z.object({
        ClockTime: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        CurrentDate: z.string().exactOptional(),
        CurrentTime: z.string().exactOptional(),
        Day: z.string().exactOptional(),
        Hour: z.string().exactOptional(),
        Locale: z.string().exactOptional(),
        Minute: z.string().exactOptional(),
        Month: z.string().exactOptional(),
        MonthNumber: z.string().exactOptional(),
        Second: z.string().exactOptional(),
        TimeStamp: z.string().exactOptional(),
        Weekday: z.string().exactOptional(),
        Year: z.string().exactOptional(),
        Zone: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
