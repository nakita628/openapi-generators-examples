import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateStackRequestSchema, UpdateStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateStack: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStackRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateStackResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
