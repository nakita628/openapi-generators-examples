import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEnvironmentEC2RequestSchema, CreateEnvironmentEC2ResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Router = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2: t.procedure
    .input(CreateEnvironmentEC2RequestSchema)
    .output(CreateEnvironmentEC2ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
