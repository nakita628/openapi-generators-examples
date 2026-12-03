import { os } from '@orpc/server'
import {
  ListPartnerEventSourceAccountsRequestSchema,
  ListPartnerEventSourceAccountsResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsListPartnerEventSourceAccounts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts',
    description:
      'An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers.',
    successDescription: 'Success',
  })
  .input(ListPartnerEventSourceAccountsRequestSchema)
  .output(ListPartnerEventSourceAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
