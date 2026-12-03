import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeReplicationTaskAssessmentResultsResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResults = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    description:
      '<p>Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results.</p> <p>For more information about DMS task assessments, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      ReplicationTaskArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeReplicationTaskAssessmentResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
