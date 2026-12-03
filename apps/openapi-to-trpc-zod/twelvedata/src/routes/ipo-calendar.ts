import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetIpoCalendar200ResponseValueInnerSchema } from '../components'

const t = initTRPC.create()

export const ipoCalendarRouter = t.router({
  getIpoCalendar: t.procedure
    .input(
      z.object({
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.array(GetIpoCalendar200ResponseValueInnerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
