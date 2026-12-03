import { os } from '@orpc/server'
import * as v from 'valibot'
import { BackTestAnomalyDetectorResponseSchema } from '../components'

export const postBackTestAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/BackTestAnomalyDetector',
    description: 'Runs a backtest for anomaly detection for the specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
    }),
  )
  .output(BackTestAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
