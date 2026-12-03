import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const getRegionMarketShareRouter = t.router({
  getGetRegionMarketShare: t.procedure
    .input(v.object({ jwt: v.string(), regionName: v.optional(v.string(), 'REGION_STATE_CA') }))
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
