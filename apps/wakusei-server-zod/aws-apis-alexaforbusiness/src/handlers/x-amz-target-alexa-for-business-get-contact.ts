import { os } from '@orpc/server'
import { GetContactRequestSchema, GetContactResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetContact',
    description: 'Gets the contact details by the contact ARN.',
    successDescription: 'Success',
  })
  .input(GetContactRequestSchema)
  .output(GetContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
