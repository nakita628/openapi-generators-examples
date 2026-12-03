import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAnomalyGroupSummariesResponseSchema } from '../components'

export const postListAnomalyGroupSummaries = os
  .route({
    method: 'POST',
    path: '/ListAnomalyGroupSummaries',
    description: 'Returns a list of anomaly groups.',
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
      SensitivityThreshold: type('number.integer >= 0 & number.integer <= 100').describe(
        'The minimum severity score for inclusion in the output.',
      ),
    }),
  )
  .output(ListAnomalyGroupSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
