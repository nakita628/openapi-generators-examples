import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTerminologiesResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ListTerminologies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    description: 'Provides a list of custom terminologies associated with your account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListTerminologiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
