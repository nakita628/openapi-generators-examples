import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStackRequestSchema, DeleteStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteStack: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStackRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteStackResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
