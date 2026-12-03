import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateBatchInferenceJobRequestSchema,
  CreateBatchInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateBatchInferenceJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateBatchInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBatchInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
