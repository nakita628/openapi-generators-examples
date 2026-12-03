import { os } from '@orpc/server'
import { AddAttachmentsToSetRequestSchema, AddAttachmentsToSetResponseSchema } from '../components'

export const postXAmzTargetAWSSupport20130415AddAttachmentsToSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
    description:
      '<p>Adds one or more attachments to an attachment set. </p> <p>An attachment set is a temporary container for attachments that you add to a case or case communication. The set is available for 1 hour after it\'s created. The <code>expiryTime</code> returned in the response is when the set expires. </p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(AddAttachmentsToSetRequestSchema)
  .output(AddAttachmentsToSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
