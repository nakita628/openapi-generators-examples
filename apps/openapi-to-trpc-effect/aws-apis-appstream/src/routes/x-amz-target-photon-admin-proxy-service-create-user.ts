import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserRequestSchema, CreateUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateUser: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
