import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTopicsDetectionJobRequestSchema,
  DescribeTopicsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeTopicsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeTopicsDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTopicsDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTopicsDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
