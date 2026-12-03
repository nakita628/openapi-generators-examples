import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeactivateAnomalyDetectorResponseSchema } from '../components'

export const postDeactivateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/DeactivateAnomalyDetector',
    description: 'Deactivates an anomaly detector.',
    successDescription: 'Success',
  })
  .input(
    type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
    }),
  )
  .output(DeactivateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
