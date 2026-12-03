import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetUserIdRequestSchema, GetUserIdResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreGetUserIdRouter = t.router({
  postXAmzTargetAWSIdentityStoreGetUserId: t.procedure
    .input(Schema.toStandardSchemaV1(GetUserIdRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUserIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
