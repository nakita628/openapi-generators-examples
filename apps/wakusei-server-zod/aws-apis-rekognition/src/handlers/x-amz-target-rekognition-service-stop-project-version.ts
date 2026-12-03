import { os } from '@orpc/server'
import { StopProjectVersionRequestSchema, StopProjectVersionResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceStopProjectVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.StopProjectVersion',
    description:
      '<p>Stops a running model. The operation might take a while to complete. To check the current status, call <a>DescribeProjectVersions</a>. </p> <p>This operation requires permissions to perform the <code>rekognition:StopProjectVersion</code> action.</p>',
    successDescription: 'Success',
  })
  .input(StopProjectVersionRequestSchema)
  .output(StopProjectVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
