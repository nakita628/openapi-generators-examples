import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEntitiesDetectionJobRequestSchema,
  DescribeEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEntitiesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEntitiesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEntitiesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
