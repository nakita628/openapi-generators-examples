import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

const t = initTRPC.create()

export const AccidentStatsRouter = t.router({
  getAccidentStatsYear: t.procedure
    .input(z.object({ year: z.int32() }))
    .output(z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
