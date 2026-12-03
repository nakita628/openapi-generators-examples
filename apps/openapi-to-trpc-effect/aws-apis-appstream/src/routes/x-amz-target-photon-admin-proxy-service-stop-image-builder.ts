import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopImageBuilderRequestSchema, StopImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStopImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStopImageBuilder: t.procedure
    .input(Schema.toStandardSchemaV1(StopImageBuilderRequestSchema))
    .output(Schema.toStandardSchemaV1(StopImageBuilderResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
