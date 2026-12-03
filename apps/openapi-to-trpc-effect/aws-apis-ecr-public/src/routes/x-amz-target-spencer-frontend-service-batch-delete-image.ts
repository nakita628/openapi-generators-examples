import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDeleteImageRequestSchema, BatchDeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceBatchDeleteImageRouter = t.router({
  postXAmzTargetSpencerFrontendServiceBatchDeleteImage: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteImageRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
