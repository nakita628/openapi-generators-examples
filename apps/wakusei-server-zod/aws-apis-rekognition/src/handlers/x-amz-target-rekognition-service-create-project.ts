import { os } from '@orpc/server'
import { CreateProjectRequestSchema, CreateProjectResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceCreateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.CreateProject',
    description:
      '<p>Creates a new Amazon Rekognition Custom Labels project. A project is a group of resources (datasets, model versions) that you use to create and manage Amazon Rekognition Custom Labels models. </p> <p>This operation requires permissions to perform the <code>rekognition:CreateProject</code> action.</p>',
    successDescription: 'Success',
  })
  .input(CreateProjectRequestSchema)
  .output(CreateProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
