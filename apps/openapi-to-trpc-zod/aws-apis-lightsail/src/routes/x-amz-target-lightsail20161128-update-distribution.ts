import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDistributionRequestSchema, UpdateDistributionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateDistributionRouter = t.router({
  postXAmzTargetLightsail20161128UpdateDistribution: t.procedure
    .input(UpdateDistributionRequestSchema)
    .output(UpdateDistributionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
