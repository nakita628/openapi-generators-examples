import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEnvironmentMembershipRequestSchema,
  DeleteEnvironmentMembershipResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteEnvironmentMembershipRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteEnvironmentMembershipResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
