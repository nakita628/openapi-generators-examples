import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAnomalyGroupTimeSeriesResponseSchema } from '../components'

export const postListAnomalyGroupTimeSeries = os
  .route({
    method: 'POST',
    path: '/ListAnomalyGroupTimeSeries',
    description: 'Gets a list of anomalous metrics for a measure in an anomaly group.',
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
      AnomalyGroupId: z
        .string()
        .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .max(63)
        .meta({ description: 'The ID of the anomaly group.' }),
      MetricName: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .max(256)
        .meta({ description: 'The name of the measure field.' }),
    }),
  )
  .output(ListAnomalyGroupTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
