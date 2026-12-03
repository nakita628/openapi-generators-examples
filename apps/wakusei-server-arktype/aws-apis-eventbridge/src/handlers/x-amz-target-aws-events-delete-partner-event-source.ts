import { os } from '@orpc/server'
import { DeletePartnerEventSourceRequestSchema } from '../components'

export const postXAmzTargetAWSEventsDeletePartnerEventSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DeletePartnerEventSource',
    description:
      '<p>This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers.</p> <p>When you delete an event source, the status of the corresponding partner event bus in the Amazon Web Services customer account becomes DELETED.</p> <p/>',
    successDescription: 'Success',
  })
  .input(DeletePartnerEventSourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
