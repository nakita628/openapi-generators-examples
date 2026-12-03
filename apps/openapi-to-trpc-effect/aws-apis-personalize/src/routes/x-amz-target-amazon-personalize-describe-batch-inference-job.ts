import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeBatchInferenceJobRequestSchema,
  DescribeBatchInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeBatchInferenceJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeBatchInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBatchInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeBatchInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
