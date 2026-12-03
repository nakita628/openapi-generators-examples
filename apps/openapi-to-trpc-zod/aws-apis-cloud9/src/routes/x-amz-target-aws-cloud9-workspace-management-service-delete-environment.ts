import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEnvironmentRequestSchema, DeleteEnvironmentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment: t.procedure
    .input(DeleteEnvironmentRequestSchema)
    .output(DeleteEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
