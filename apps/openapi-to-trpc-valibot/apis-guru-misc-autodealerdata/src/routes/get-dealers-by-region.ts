import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DealershipDataPaginatedRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByRegionRouter = t.router({
  getGetDealersByRegion: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        regionName: v.optional(v.string(), 'REGION_STATE_CA'),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(DealershipDataPaginatedRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
