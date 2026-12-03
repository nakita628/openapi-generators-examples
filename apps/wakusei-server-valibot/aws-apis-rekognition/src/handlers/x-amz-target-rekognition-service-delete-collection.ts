import { os } from '@orpc/server'
import { DeleteCollectionRequestSchema, DeleteCollectionResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDeleteCollection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DeleteCollection',
    description:
      '<p>Deletes the specified collection. Note that this operation removes all faces in the collection. For an example, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/delete-collection-procedure.html">Deleting a collection</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteCollection</code> action.</p>',
    successDescription: 'Success',
  })
  .input(DeleteCollectionRequestSchema)
  .output(DeleteCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
