import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableUserRequestSchema, DisableUserResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisableUserRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDisableUser: t.procedure
    .input(Schema.toStandardSchemaV1(DisableUserRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableUserResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
