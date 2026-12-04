import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV1CalendarReadarrIcs: t.procedure
    .input(
      z.object({
        pastDays: z.int32().default(7).exactOptional(),
        futureDays: z.int32().default(28).exactOptional(),
        tagList: z.string().default('').exactOptional(),
        unmonitored: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
