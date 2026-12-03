import { os } from '@orpc/server'
import {
  ListPartnerEventSourcesRequestSchema,
  ListPartnerEventSourcesResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsListPartnerEventSources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListPartnerEventSources',
    description:
      'An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers.',
    successDescription: 'Success',
  })
  .input(ListPartnerEventSourcesRequestSchema)
  .output(ListPartnerEventSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
