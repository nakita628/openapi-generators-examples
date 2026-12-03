import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BasicModelStatsRespSchema } from '../components'

const t = initTRPC.create()

export const salePriceRouter = t.router({
  getSalePrice: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        brandName: v.string(),
        regionName: v.optional(v.string(), 'REGION_STATE_CA'),
      }),
    )
    .output(BasicModelStatsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
