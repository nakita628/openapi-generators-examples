import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  FilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsRouter =
  t.router({
    postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments: t.procedure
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
                    '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(DescribeReplicationTaskIndividualAssessmentsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
