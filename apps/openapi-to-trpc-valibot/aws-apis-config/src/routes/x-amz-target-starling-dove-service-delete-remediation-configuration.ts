import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRemediationConfigurationRequestSchema,
  DeleteRemediationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteRemediationConfigurationRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteRemediationConfiguration: t.procedure
    .input(DeleteRemediationConfigurationRequestSchema)
    .output(DeleteRemediationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
