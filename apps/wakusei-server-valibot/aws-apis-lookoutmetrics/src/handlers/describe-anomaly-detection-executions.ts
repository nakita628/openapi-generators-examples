import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeAnomalyDetectionExecutionsResponseSchema } from '../components'

export const postDescribeAnomalyDetectionExecutions = os
  .route({
    method: 'POST',
    path: '/DescribeAnomalyDetectionExecutions',
    description: 'Returns information about the status of the specified anomaly detection jobs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
      Timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
            ),
            v.maxCodePoints(60),
          ),
          v.description('The timestamp of the anomaly detection job.'),
        ),
      ),
    }),
  )
  .output(DescribeAnomalyDetectionExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
