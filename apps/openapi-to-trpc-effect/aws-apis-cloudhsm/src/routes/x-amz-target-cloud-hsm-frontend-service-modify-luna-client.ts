import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyLunaClientRequestSchema, ModifyLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceModifyLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceModifyLunaClient: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyLunaClientRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyLunaClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
