import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyHsmRequestSchema, ModifyHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceModifyHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceModifyHsm: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyHsmRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyHsmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
