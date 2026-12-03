import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteApplicationRequestSchema, DeleteApplicationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteApplicationRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
