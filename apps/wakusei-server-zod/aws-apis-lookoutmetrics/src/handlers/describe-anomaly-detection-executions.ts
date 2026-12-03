import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeAnomalyDetectionExecutionsResponseSchema } from '../components'

export const postDescribeAnomalyDetectionExecutions = os
  .route({
    method: 'POST',
    path: '/DescribeAnomalyDetectionExecutions',
    description: 'Returns information about the status of the specified anomaly detection jobs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      Timestamp: z
        .string()
        .regex(
          /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
        )
        .max(60)
        .meta({ description: 'The timestamp of the anomaly detection job.' })
        .exactOptional(),
    }),
  )
  .output(DescribeAnomalyDetectionExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
