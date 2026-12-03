import { os } from '@orpc/server'
import { DeleteProjectRequestSchema, DeleteProjectResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDeleteProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DeleteProject',
    description:
      '<p>Deletes an Amazon Rekognition Custom Labels project. To delete a project you must first delete all models associated with the project. To delete a model, see <a>DeleteProjectVersion</a>.</p> <p> <code>DeleteProject</code> is an asynchronous operation. To check if the project is deleted, call <a>DescribeProjects</a>. The project is deleted when the project no longer appears in the response. Be aware that deleting a given project will also delete any <code>ProjectPolicies</code> associated with that project.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteProject</code> action. </p>',
    successDescription: 'Success',
  })
  .input(DeleteProjectRequestSchema)
  .output(DeleteProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
