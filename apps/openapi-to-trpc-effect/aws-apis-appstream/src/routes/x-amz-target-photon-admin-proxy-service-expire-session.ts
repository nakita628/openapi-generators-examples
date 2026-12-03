import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExpireSessionRequestSchema, ExpireSessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceExpireSessionRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceExpireSession: t.procedure
    .input(Schema.toStandardSchemaV1(ExpireSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(ExpireSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
