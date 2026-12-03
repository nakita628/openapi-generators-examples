import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DealershipDataPaginatedRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByRegionRouter = t.router({
  getGetDealersByRegion: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        regionName: z.string().default('REGION_STATE_CA').exactOptional(),
        page: z.int().default(1).exactOptional(),
      }),
    )
    .output(DealershipDataPaginatedRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
