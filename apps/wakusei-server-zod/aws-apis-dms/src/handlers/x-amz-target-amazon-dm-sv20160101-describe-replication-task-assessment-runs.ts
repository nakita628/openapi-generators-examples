import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeReplicationTaskAssessmentRunsResponseSchema,
  FilterListSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
    description:
      "<p>Returns a paginated list of premigration assessment runs based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, replication instances, and assessment run status values.</p> <note> <p>This operation doesn't return information about individual assessments. For this information, see the <code>DescribeReplicationTaskIndividualAssessments</code> operation. </p> </note>",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
