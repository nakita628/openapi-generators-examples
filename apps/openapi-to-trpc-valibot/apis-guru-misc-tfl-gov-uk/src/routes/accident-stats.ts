import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

const t = initTRPC.create()

export const AccidentStatsRouter = t.router({
  getAccidentStatsYear: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
