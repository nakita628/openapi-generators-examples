import { os } from '@orpc/server'
import {
  CreateConferenceProviderRequestSchema,
  CreateConferenceProviderResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessCreateConferenceProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
    description: "Adds a new conference provider under the user's AWS account.",
    successDescription: 'Success',
  })
  .input(CreateConferenceProviderRequestSchema)
  .output(CreateConferenceProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
