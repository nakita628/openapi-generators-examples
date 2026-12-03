import { os } from '@orpc/server'
import * as z from 'zod'
import { DeactivateAnomalyDetectorResponseSchema } from '../components'

export const postDeactivateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/DeactivateAnomalyDetector',
    description: 'Deactivates an anomaly detector.',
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
  .output(DeactivateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
