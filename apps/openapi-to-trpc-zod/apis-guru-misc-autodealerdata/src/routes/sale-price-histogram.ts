import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BucketRespSchema } from '../components'

const t = initTRPC.create()

export const salePriceHistogramRouter = t.router({
  getSalePriceHistogram: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        modelName: z.string(),
        brandName: z.string(),
        regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      }),
    )
    .output(BucketRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
