import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateEnvironmentMembershipRequestSchema,
  UpdateEnvironmentMembershipResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateEnvironmentMembershipRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateEnvironmentMembershipResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
