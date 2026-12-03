import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  FilterListSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
    description:
      '<p>Returns a paginated list of individual assessments based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, and assessment status values.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
        ),
      ),
    }),
  )
  .output(DescribeReplicationTaskIndividualAssessmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
