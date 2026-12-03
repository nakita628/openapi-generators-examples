import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyHapgRequestSchema, ModifyHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceModifyHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceModifyHapg: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyHapgRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyHapgResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
