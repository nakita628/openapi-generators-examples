import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const getRegionBrandMarketShareRouter = t.router({
  getGetRegionBrandMarketShare: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        brandName: z.string(),
        regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      }),
    )
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
