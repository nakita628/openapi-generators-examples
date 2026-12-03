import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEnvironmentMembershipRequestSchema,
  UpdateEnvironmentMembershipResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership: t.procedure
      .input(UpdateEnvironmentMembershipRequestSchema)
      .output(UpdateEnvironmentMembershipResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
