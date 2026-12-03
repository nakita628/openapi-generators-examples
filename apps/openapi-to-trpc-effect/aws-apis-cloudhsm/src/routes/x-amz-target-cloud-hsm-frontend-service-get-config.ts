import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetConfigRequestSchema, GetConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceGetConfigRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceGetConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(GetConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
