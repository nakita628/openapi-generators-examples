import { os } from '@orpc/server'
import { DeleteFacesRequestSchema, DeleteFacesResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDeleteFaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DeleteFaces',
    description:
      '<p>Deletes faces from a collection. You specify a collection ID and an array of face IDs to remove from the collection.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteFaces</code> action.</p>',
    successDescription: 'Success',
  })
  .input(DeleteFacesRequestSchema)
  .output(DeleteFacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
