import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeReplicationTaskAssessmentRunsResponseSchema,
  FilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRuns: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationTaskAssessmentRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
