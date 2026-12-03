import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateGroupMembershipRequestSchema,
  CreateGroupMembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreCreateGroupMembershipRouter = t.router({
  postXAmzTargetAWSIdentityStoreCreateGroupMembership: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGroupMembershipRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGroupMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
