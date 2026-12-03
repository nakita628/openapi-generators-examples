import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListConferenceProvidersResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListConferenceProviders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    description: 'Lists conference providers under a specific AWS account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListConferenceProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
