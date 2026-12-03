import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CollectionIdSchema,
  FaceIdListSchema,
  ListFacesResponseSchema,
  UserIdSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceListFaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListFaces',
    description:
      '<p>Returns metadata for faces in the specified collection. This metadata includes information such as the bounding box coordinates, the confidence (that the bounding box contains a face), and face ID. For an example, see Listing Faces in a Collection in the Amazon Rekognition Developer Guide.</p> <p>This operation requires permissions to perform the <code>rekognition:ListFaces</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      CollectionId: type(CollectionIdSchema).and(
        type('unknown').describe('ID of the collection from which to list the faces.'),
      ),
      'UserId?': type(UserIdSchema).and(
        type('unknown').describe(
          'An array of user IDs to filter results with when listing faces in a collection.',
        ),
      ),
      'FaceIds?': type(FaceIdListSchema).and(
        type('unknown').describe(
          'An array of face IDs to filter results with when listing faces in a collection.',
        ),
      ),
    }),
  )
  .output(ListFacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
