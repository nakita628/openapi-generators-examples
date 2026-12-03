import { os } from '@orpc/server'
import * as z from 'zod'
import { ListConferenceProvidersResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListConferenceProviders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    description: 'Lists conference providers under a specific AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListConferenceProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
