import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateUserRouter = t.router({
  postXAmzTargetWorkMailServiceCreateUser: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
