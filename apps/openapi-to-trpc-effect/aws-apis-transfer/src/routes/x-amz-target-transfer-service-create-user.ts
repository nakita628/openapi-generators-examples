import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateUserRouter = t.router({
  postXAmzTargetTransferServiceCreateUser: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
