import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRemediationConfigurationsRequestSchema,
  PutRemediationConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutRemediationConfigurationsRouter = t.router({
  postXAmzTargetStarlingDoveServicePutRemediationConfigurations: t.procedure
    .input(PutRemediationConfigurationsRequestSchema)
    .output(PutRemediationConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
