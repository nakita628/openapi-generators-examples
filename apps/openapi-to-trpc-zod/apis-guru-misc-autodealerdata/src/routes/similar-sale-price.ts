import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SimilarSalePriceRespSchema } from '../components'

const t = initTRPC.create()

export const similarSalePriceRouter = t.router({
  getSimilarSalePrice: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        vin: z.string(),
        regionName: z.string().default('REGION_STATE_CA').exactOptional(),
        daysBack: z.int().default(45).exactOptional(),
        sameYear: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SimilarSalePriceRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
