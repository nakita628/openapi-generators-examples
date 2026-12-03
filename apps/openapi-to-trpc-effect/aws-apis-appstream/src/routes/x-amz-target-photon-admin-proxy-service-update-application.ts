import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateApplicationRequestSchema, UpdateApplicationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateApplicationRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateApplicationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
