import { os } from '@orpc/server'
import * as v from 'valibot'
import { ActivateAnomalyDetectorResponseSchema } from '../components'

export const postActivateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/ActivateAnomalyDetector',
    description: 'Activates an anomaly detector.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the anomaly detector.'),
      ),
    }),
  )
  .output(ActivateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
