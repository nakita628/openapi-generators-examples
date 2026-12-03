import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAnomalyGroupSummariesResponseSchema } from '../components'

export const postListAnomalyGroupSummaries = os
  .route({
    method: 'POST',
    path: '/ListAnomalyGroupSummaries',
    description: 'Returns a list of anomaly groups.',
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
      SensitivityThreshold: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('The minimum severity score for inclusion in the output.'),
      ),
    }),
  )
  .output(ListAnomalyGroupSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
