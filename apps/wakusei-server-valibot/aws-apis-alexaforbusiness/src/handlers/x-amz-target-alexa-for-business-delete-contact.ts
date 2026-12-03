import { os } from '@orpc/server'
import { DeleteContactRequestSchema, DeleteContactResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteContact',
    description: 'Deletes a contact by the contact ARN.',
    successDescription: 'Success',
  })
  .input(DeleteContactRequestSchema)
  .output(DeleteContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
