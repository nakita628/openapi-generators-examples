import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetIpoCalendar200ResponseValueInnerSchema } from '../components'

const t = initTRPC.create()

export const ipoCalendarRouter = t.router({
  getIpoCalendar: t.procedure
    .input(
      v.partial(
        v.object({
          exchange: v.string(),
          mic_code: v.string(),
          country: v.string(),
          start_date: v.string(),
          end_date: v.string(),
        }),
      ),
    )
    .output(v.record(v.string(), v.array(GetIpoCalendar200ResponseValueInnerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
