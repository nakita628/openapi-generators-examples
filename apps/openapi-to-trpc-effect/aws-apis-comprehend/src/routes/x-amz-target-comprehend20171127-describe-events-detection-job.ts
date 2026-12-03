import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEventsDetectionJobRequestSchema,
  DescribeEventsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEventsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEventsDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventsDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventsDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
