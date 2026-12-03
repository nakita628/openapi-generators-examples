import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SimilarSalePriceRespSchema } from '../components'

const t = initTRPC.create()

export const similarSalePriceRouter = t.router({
  getSimilarSalePrice: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        vin: v.string(),
        regionName: v.optional(v.string(), 'REGION_STATE_CA'),
        daysBack: v.optional(v.pipe(v.number(), v.integer()), 45),
        sameYear: v.optional(v.boolean(), false),
      }),
    )
    .output(SimilarSalePriceRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
