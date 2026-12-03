import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActivateAnomalyDetectorResponseSchema } from '../components'

export const postActivateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/ActivateAnomalyDetector',
    description: 'Activates an anomaly detector.',
    successDescription: 'Success',
  })
  .input(
    type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the anomaly detector.'),
    }),
  )
  .output(ActivateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
