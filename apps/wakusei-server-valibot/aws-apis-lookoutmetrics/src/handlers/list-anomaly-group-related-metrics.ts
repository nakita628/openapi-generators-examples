import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
      AnomalyGroupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
          v.maxCodePoints(63),
        ),
        v.description('The ID of the anomaly group.'),
      ),
      RelationshipTypeFilter: v.optional(
        v.pipe(
          v.picklist(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP']),
          v.description(
            'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
          ),
        ),
      ),
    }),
  )
  .output(ListAnomalyGroupRelatedMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
