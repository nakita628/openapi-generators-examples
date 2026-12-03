import { os } from '@orpc/server'
import { CreateCollectionRequestSchema, CreateCollectionResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceCreateCollection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.CreateCollection',
    description:
      '<p>Creates a collection in an AWS Region. You can add faces to the collection using the <a>IndexFaces</a> operation. </p> <p>For example, you might create collections, one for each of your application users. A user can then index faces using the <code>IndexFaces</code> operation and persist results in a specific collection. Then, a user can search the collection for faces in the user-specific container. </p> <p>When you create a collection, it is associated with the latest version of the face model version.</p> <note> <p>Collection names are case-sensitive.</p> </note> <p>This operation requires permissions to perform the <code>rekognition:CreateCollection</code> action. If you want to tag your collection, you also require permission to perform the <code>rekognition:TagResource</code> operation.</p>',
    successDescription: 'Success',
  })
  .input(CreateCollectionRequestSchema)
  .output(CreateCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
