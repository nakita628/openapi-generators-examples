import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeactivateAnomalyDetectorResponseSchema } from '../components'

export const postDeactivateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/DeactivateAnomalyDetector',
    description: 'Deactivates an anomaly detector.',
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
  .output(DeactivateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
