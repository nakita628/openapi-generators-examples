import { os } from '@orpc/server'
import { SearchUsersByImageRequestSchema, SearchUsersByImageResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceSearchUsersByImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.SearchUsersByImage',
    description:
      '<p>Searches for UserIDs using a supplied image. It first detects the largest face in the image, and then searches a specified collection for matching UserIDs. </p> <p>The operation returns an array of UserIDs that match the face in the supplied image, ordered by similarity score with the highest similarity first. It also returns a bounding box for the face found in the input image. </p> <p>Information about faces detected in the supplied image, but not used for the search, is returned in an array of <code>UnsearchedFace</code> objects. If no valid face is detected in the image, the response will contain an empty <code>UserMatches</code> list and no <code>SearchedFace</code> object. </p>',
    successDescription: 'Success',
  })
  .input(SearchUsersByImageRequestSchema)
  .output(SearchUsersByImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
