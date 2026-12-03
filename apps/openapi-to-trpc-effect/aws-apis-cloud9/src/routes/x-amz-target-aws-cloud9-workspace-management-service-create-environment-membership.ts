import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEnvironmentMembershipRequestSchema,
  CreateEnvironmentMembershipResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembership: t.procedure
      .input(Schema.toStandardSchemaV1(CreateEnvironmentMembershipRequestSchema))
      .output(Schema.toStandardSchemaV1(CreateEnvironmentMembershipResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
