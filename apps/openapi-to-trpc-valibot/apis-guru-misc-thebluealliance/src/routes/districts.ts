import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DistrictListSchema } from '../components'

const t = initTRPC.create()

export const districtsRouter = t.router({
  getDistrictsYear: t.procedure
    .input(v.object({ year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(DistrictListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
