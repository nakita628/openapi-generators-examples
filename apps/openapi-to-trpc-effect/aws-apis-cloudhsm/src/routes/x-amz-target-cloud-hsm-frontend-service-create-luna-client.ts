import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLunaClientRequestSchema, CreateLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceCreateLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceCreateLunaClient: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLunaClientRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLunaClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
