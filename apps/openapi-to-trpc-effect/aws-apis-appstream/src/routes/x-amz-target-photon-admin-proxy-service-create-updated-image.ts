import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUpdatedImageRequestSchema, CreateUpdatedImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateUpdatedImageRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateUpdatedImage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUpdatedImageRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUpdatedImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
