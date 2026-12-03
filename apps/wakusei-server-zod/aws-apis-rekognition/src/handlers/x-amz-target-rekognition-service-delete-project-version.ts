import { os } from '@orpc/server'
import {
  DeleteProjectVersionRequestSchema,
  DeleteProjectVersionResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceDeleteProjectVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DeleteProjectVersion',
    description:
      "<p>Deletes an Amazon Rekognition Custom Labels model. </p> <p>You can't delete a model if it is running or if it is training. To check the status of a model, use the <code>Status</code> field returned from <a>DescribeProjectVersions</a>. To stop a running model call <a>StopProjectVersion</a>. If the model is training, wait until it finishes.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteProjectVersion</code> action. </p>",
    successDescription: 'Success',
  })
  .input(DeleteProjectVersionRequestSchema)
  .output(DeleteProjectVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
