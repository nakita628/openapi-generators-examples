import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BasicModelStatsRespSchema } from '../components'

const t = initTRPC.create()

export const listPriceRouter = t.router({
  getListPrice: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        brandName: z.string(),
        regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      }),
    )
    .output(BasicModelStatsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
