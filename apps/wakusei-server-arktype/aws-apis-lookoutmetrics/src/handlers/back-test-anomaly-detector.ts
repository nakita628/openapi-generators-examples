import { os } from '@orpc/server'
import { type } from 'arktype'
import { BackTestAnomalyDetectorResponseSchema } from '../components'

export const postBackTestAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/BackTestAnomalyDetector',
    description: 'Runs a backtest for anomaly detection for the specified resource.',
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
  .output(BackTestAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
