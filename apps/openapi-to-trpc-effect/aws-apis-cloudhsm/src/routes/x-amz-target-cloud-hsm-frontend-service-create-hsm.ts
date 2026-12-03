import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHsmRequestSchema, CreateHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceCreateHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceCreateHsm: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHsmRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHsmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
