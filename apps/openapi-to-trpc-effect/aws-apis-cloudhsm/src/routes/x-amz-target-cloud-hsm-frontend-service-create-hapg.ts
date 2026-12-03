import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHapgRequestSchema, CreateHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceCreateHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceCreateHapg: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHapgRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHapgResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
