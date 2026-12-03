import { os } from '@orpc/server'
import {
  UpdateConferenceProviderRequestSchema,
  UpdateConferenceProviderResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessUpdateConferenceProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
    description: "Updates an existing conference provider's settings.",
    successDescription: 'Success',
  })
  .input(UpdateConferenceProviderRequestSchema)
  .output(UpdateConferenceProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
