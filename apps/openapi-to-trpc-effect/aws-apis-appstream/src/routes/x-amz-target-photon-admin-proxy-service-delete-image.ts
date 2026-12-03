import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteImageRequestSchema, DeleteImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteImageRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteImage: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteImageRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
