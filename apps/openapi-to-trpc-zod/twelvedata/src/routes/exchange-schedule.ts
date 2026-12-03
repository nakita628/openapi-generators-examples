import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetExchangeSchedule200ResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeScheduleRouter = t.router({
  getExchangeSchedule: t.procedure
    .input(
      z.object({
        mic_name: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        date: z.string().exactOptional(),
      }),
    )
    .output(GetExchangeSchedule200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
