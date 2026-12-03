import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListConferenceProvidersResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListConferenceProviders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    description: 'Lists conference providers under a specific AWS account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListConferenceProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
