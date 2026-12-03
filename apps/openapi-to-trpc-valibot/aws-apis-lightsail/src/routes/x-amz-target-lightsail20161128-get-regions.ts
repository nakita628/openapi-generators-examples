import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegionsRequestSchema, GetRegionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRegionsRouter = t.router({
  postXAmzTargetLightsail20161128GetRegions: t.procedure
    .input(GetRegionsRequestSchema)
    .output(GetRegionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
