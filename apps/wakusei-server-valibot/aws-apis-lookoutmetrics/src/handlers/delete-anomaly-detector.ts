import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the detector to delete.'),
      ),
    }),
  )
  .output(DeleteAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
