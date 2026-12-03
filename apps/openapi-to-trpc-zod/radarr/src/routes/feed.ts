import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CalendarReleaseTypeSchema } from '../components'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedV3CalendarRadarrIcs: t.procedure
    .input(
      z.object({
        pastDays: z.int32().default(7).exactOptional(),
        futureDays: z.int32().default(28).exactOptional(),
        tags: z.string().default('').exactOptional(),
        unmonitored: z.boolean().default(false).exactOptional(),
        releaseTypes: z.array(CalendarReleaseTypeSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
