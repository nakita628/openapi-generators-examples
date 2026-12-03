import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateImageBuilderRequestSchema, CreateImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateImageBuilder: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImageBuilderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImageBuilderResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
