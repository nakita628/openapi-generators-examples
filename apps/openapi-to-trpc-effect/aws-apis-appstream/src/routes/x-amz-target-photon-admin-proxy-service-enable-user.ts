import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableUserRequestSchema, EnableUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceEnableUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceEnableUser: t.procedure
    .input(Schema.toStandardSchemaV1(EnableUserRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableUserResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
