import { os } from '@orpc/server'
import {
  GetConferenceProviderRequestSchema,
  GetConferenceProviderResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessGetConferenceProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
    description: 'Gets details about a specific conference provider.',
    successDescription: 'Success',
  })
  .input(GetConferenceProviderRequestSchema)
  .output(GetConferenceProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
