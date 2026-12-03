import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRetentionConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteRetentionConfigurationRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteRetentionConfiguration: t.procedure
    .input(DeleteRetentionConfigurationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
