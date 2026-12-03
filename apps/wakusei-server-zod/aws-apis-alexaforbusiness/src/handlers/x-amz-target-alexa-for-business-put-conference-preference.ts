import { os } from '@orpc/server'
import {
  PutConferencePreferenceRequestSchema,
  PutConferencePreferenceResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessPutConferencePreference = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
    description:
      'Sets the conference preferences on a specific conference provider at the account level.',
    successDescription: 'Success',
  })
  .input(PutConferencePreferenceRequestSchema)
  .output(PutConferencePreferenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
