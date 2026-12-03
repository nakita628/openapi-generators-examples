import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the detector to delete.'),
    }),
  )
  .output(DeleteAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
