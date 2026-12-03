import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetExchangeSchedule200ResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeScheduleRouter = t.router({
  getExchangeSchedule: t.procedure
    .input(
      v.partial(
        v.object({
          mic_name: v.string(),
          mic_code: v.string(),
          country: v.string(),
          date: v.string(),
        }),
      ),
    )
    .output(GetExchangeSchedule200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
