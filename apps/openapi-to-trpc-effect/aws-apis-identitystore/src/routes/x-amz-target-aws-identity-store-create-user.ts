import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreCreateUserRouter = t.router({
  postXAmzTargetAWSIdentityStoreCreateUser: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
