import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHsmRequestSchema, DeleteHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDeleteHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDeleteHsm: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteHsmRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteHsmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
