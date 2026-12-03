import { os } from '@orpc/server'
import { UpdateContactRequestSchema, UpdateContactResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateContact',
    description: 'Updates the contact details by the contact ARN.',
    successDescription: 'Success',
  })
  .input(UpdateContactRequestSchema)
  .output(UpdateContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
