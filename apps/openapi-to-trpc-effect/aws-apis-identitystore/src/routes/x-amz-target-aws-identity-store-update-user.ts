import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUserRequestSchema, UpdateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreUpdateUserRouter = t.router({
  postXAmzTargetAWSIdentityStoreUpdateUser: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
