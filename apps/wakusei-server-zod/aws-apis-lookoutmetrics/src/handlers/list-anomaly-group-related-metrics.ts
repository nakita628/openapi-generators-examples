import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAnomalyGroupRelatedMetricsResponseSchema } from '../components'

export const postListAnomalyGroupRelatedMetrics = os
  .route({
    method: 'POST',
    path: '/ListAnomalyGroupRelatedMetrics',
    description:
      'Returns a list of measures that are potential causes or effects of an anomaly group.',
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
      RelationshipTypeFilter: z
        .enum(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP'])
        .meta({
          description:
            'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        })
        .exactOptional(),
    }),
  )
  .output(ListAnomalyGroupRelatedMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
