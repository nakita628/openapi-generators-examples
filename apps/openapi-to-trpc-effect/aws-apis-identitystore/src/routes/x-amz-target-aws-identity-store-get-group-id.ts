import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGroupIdRequestSchema, GetGroupIdResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreGetGroupIdRouter = t.router({
  postXAmzTargetAWSIdentityStoreGetGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(GetGroupIdRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGroupIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
