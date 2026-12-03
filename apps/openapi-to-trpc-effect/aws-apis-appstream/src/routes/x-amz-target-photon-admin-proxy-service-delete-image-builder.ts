import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteImageBuilderRequestSchema, DeleteImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteImageBuilder: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteImageBuilderRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteImageBuilderResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
