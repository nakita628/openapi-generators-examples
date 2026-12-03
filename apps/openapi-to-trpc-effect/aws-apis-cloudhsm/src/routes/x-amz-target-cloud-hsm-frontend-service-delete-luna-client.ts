import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLunaClientRequestSchema, DeleteLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDeleteLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDeleteLunaClient: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLunaClientRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLunaClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
