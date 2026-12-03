import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLunaClientRequestSchema, DescribeLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDescribeLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDescribeLunaClient: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLunaClientRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLunaClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
