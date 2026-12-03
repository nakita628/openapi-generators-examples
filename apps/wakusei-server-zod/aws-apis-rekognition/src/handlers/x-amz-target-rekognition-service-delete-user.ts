import { os } from '@orpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDeleteUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DeleteUser',
    description:
      'Deletes the specified UserID within the collection. Faces that are associated with the UserID are disassociated from the UserID before deleting the specified UserID. If the specified <code>Collection</code> or <code>UserID</code> is already deleted or not found, a <code>ResourceNotFoundException</code> will be thrown. If the action is successful with a 200 response, an empty HTTP body is returned. ',
    successDescription: 'Success',
  })
  .input(DeleteUserRequestSchema)
  .output(DeleteUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
