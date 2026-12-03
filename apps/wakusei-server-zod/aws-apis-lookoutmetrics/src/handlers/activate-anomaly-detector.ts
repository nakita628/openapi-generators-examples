import { os } from '@orpc/server'
import * as z from 'zod'
import { ActivateAnomalyDetectorResponseSchema } from '../components'

export const postActivateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/ActivateAnomalyDetector',
    description: 'Activates an anomaly detector.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the anomaly detector.' }),
    }),
  )
  .output(ActivateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
