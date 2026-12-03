import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTerminologiesResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ListTerminologies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    description: 'Provides a list of custom terminologies associated with your account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListTerminologiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
