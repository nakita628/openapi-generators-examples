import { os } from '@orpc/server'
import {
  DeleteConferenceProviderRequestSchema,
  DeleteConferenceProviderResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDeleteConferenceProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
    description: 'Deletes a conference provider.',
    successDescription: 'Success',
  })
  .input(DeleteConferenceProviderRequestSchema)
  .output(DeleteConferenceProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
