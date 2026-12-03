import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartRemediationExecutionRequestSchema,
  StartRemediationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartRemediationExecutionRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartRemediationExecution: t.procedure
    .input(StartRemediationExecutionRequestSchema)
    .output(StartRemediationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
