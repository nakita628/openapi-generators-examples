import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetGroupMembershipIdRequestSchema,
  GetGroupMembershipIdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreGetGroupMembershipIdRouter = t.router({
  postXAmzTargetAWSIdentityStoreGetGroupMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(GetGroupMembershipIdRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGroupMembershipIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
