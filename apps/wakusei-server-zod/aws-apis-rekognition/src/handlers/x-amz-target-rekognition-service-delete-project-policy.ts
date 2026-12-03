import { os } from '@orpc/server'
import { DeleteProjectPolicyRequestSchema, DeleteProjectPolicyResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDeleteProjectPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DeleteProjectPolicy',
    description:
      '<p>Deletes an existing project policy.</p> <p>To get a list of project policies attached to a project, call <a>ListProjectPolicies</a>. To attach a project policy to a project, call <a>PutProjectPolicy</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteProjectPolicy</code> action.</p>',
    successDescription: 'Success',
  })
  .input(DeleteProjectPolicyRequestSchema)
  .output(DeleteProjectPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
