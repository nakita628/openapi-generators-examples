import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserRequestSchema, DeleteUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteUser: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUserResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
