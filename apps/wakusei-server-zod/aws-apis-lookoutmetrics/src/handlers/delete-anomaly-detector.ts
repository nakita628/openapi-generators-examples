import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteAnomalyDetectorResponseSchema } from '../components'

export const postDeleteAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/DeleteAnomalyDetector',
    description:
      'Deletes a detector. Deleting an anomaly detector will delete all of its corresponding resources including any configured datasets and alerts.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the detector to delete.' }),
    }),
  )
  .output(DeleteAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
