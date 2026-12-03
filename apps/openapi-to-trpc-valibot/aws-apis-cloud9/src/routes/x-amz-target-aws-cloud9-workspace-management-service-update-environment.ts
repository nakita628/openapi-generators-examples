import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEnvironmentRequestSchema, UpdateEnvironmentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironment: t.procedure
    .input(UpdateEnvironmentRequestSchema)
    .output(UpdateEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
