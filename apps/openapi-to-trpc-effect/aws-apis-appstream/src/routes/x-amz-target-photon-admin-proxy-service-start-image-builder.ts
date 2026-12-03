import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartImageBuilderRequestSchema, StartImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStartImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStartImageBuilder: t.procedure
    .input(Schema.toStandardSchemaV1(StartImageBuilderRequestSchema))
    .output(Schema.toStandardSchemaV1(StartImageBuilderResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
