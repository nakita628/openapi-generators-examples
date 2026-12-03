import { os } from '@orpc/server'
import { PutPartnerEventsRequestSchema, PutPartnerEventsResponseSchema } from '../components'

export const postXAmzTargetAWSEventsPutPartnerEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
    description:
      "This is used by SaaS partners to write events to a customer's partner event bus. Amazon Web Services customers do not use this operation.",
    successDescription: 'Success',
  })
  .input(PutPartnerEventsRequestSchema)
  .output(PutPartnerEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
