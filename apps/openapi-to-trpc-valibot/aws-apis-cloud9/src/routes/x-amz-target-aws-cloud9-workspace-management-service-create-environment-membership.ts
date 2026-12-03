import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEnvironmentMembershipRequestSchema,
  CreateEnvironmentMembershipResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembership: t.procedure
      .input(CreateEnvironmentMembershipRequestSchema)
      .output(CreateEnvironmentMembershipResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
