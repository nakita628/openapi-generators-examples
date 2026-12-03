import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHapgRequestSchema, DeleteHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDeleteHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDeleteHapg: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteHapgRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteHapgResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
