import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CollectionId: z.intersection(
        CollectionIdSchema,
        z.any().meta({ description: 'ID of the collection from which to list the faces.' }),
      ),
      UserId: z
        .intersection(
          UserIdSchema,
          z
            .any()
            .meta({
              description:
                'An array of user IDs to filter results with when listing faces in a collection.',
            }),
        )
        .exactOptional(),
      FaceIds: z
        .intersection(
          FaceIdListSchema,
          z
            .any()
            .meta({
              description:
                'An array of face IDs to filter results with when listing faces in a collection.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
