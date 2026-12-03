import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BucketRespSchema } from '../components'

const t = initTRPC.create()

export const salePriceHistogramRouter = t.router({
  getSalePriceHistogram: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        modelName: v.string(),
        brandName: v.string(),
        regionName: v.optional(v.string(), 'REGION_STATE_CA'),
      }),
    )
    .output(BucketRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
