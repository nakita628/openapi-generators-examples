import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  FilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsRouter =
  t.router({
    postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments: t.procedure
      .input(
        v.partial(
          v.object({
            MaxRecords: v.string(),
            Marker: v.string(),
            Filters: v.intersect([
              FilterListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(DescribeReplicationTaskIndividualAssessmentsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
