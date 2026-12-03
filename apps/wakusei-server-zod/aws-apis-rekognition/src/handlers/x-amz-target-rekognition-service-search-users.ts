import { os } from '@orpc/server'
import { SearchUsersRequestSchema, SearchUsersResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceSearchUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.SearchUsers',
    description:
      'Searches for UserIDs within a collection based on a <code>FaceId</code> or <code>UserId</code>. This API can be used to find the closest UserID (with a highest similarity) to associate a face. The request must be provided with either <code>FaceId</code> or <code>UserId</code>. The operation returns an array of UserID that match the <code>FaceId</code> or <code>UserId</code>, ordered by similarity score with the highest similarity first. ',
    successDescription: 'Success',
  })
  .input(SearchUsersRequestSchema)
  .output(SearchUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
