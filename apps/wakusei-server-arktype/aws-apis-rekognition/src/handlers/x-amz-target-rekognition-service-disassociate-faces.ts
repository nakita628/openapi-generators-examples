import { os } from '@orpc/server'
import { DisassociateFacesRequestSchema, DisassociateFacesResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDisassociateFaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DisassociateFaces',
    description:
      'Removes the association between a <code>Face</code> supplied in an array of <code>FaceIds</code> and the User. If the User is not present already, then a <code>ResourceNotFound</code> exception is thrown. If successful, an array of faces that are disassociated from the User is returned. If a given face is already disassociated from the given UserID, it will be ignored and not be returned in the response. If a given face is already associated with a different User or not found in the collection it will be returned as part of <code>UnsuccessfulDisassociations</code>. You can remove 1 - 100 face IDs from a user at one time.',
    successDescription: 'Success',
  })
  .input(DisassociateFacesRequestSchema)
  .output(DisassociateFacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
