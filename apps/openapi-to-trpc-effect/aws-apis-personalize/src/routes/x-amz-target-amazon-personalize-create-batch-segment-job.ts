import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateBatchSegmentJobRequestSchema,
  CreateBatchSegmentJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateBatchSegmentJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateBatchSegmentJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchSegmentJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBatchSegmentJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
