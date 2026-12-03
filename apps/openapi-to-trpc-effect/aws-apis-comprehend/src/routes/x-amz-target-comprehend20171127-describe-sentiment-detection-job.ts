import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSentimentDetectionJobRequestSchema,
  DescribeSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeSentimentDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSentimentDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSentimentDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
