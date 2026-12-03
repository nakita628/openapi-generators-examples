import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeBatchSegmentJobRequestSchema,
  DescribeBatchSegmentJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeBatchSegmentJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeBatchSegmentJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBatchSegmentJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeBatchSegmentJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
