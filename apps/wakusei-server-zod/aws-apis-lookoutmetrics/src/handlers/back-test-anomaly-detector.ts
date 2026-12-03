import { os } from '@orpc/server'
import * as z from 'zod'
import { BackTestAnomalyDetectorResponseSchema } from '../components'

export const postBackTestAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/BackTestAnomalyDetector',
    description: 'Runs a backtest for anomaly detection for the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    }),
  )
  .output(BackTestAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
