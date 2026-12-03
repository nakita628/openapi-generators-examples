import { os } from '@orpc/server'
import {
  GetConferencePreferenceRequestSchema,
  GetConferencePreferenceResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessGetConferencePreference = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
    description: 'Retrieves the existing conference preferences.',
    successDescription: 'Success',
  })
  .input(GetConferencePreferenceRequestSchema)
  .output(GetConferencePreferenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
