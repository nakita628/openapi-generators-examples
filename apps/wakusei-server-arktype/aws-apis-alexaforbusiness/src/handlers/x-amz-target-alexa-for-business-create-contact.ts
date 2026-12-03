import { os } from '@orpc/server'
import { CreateContactRequestSchema, CreateContactResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessCreateContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateContact',
    description: 'Creates a contact with the specified details.',
    successDescription: 'Success',
  })
  .input(CreateContactRequestSchema)
  .output(CreateContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
