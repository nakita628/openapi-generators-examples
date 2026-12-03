import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      AnomalyGroupId: type('string')
        .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The ID of the anomaly group.'),
      'RelationshipTypeFilter?': type(
        "'CAUSE_OF_INPUT_ANOMALY_GROUP' | 'EFFECT_OF_INPUT_ANOMALY_GROUP'",
      ).describe(
        'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
      ),
    }),
  )
  .output(ListAnomalyGroupRelatedMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
