import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteGroupMembershipRequestSchema,
  DeleteGroupMembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDeleteGroupMembershipRouter = t.router({
  postXAmzTargetAWSIdentityStoreDeleteGroupMembership: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGroupMembershipRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteGroupMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
