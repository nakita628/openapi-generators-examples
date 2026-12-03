import { os } from '@orpc/server'
import * as v from 'valibot'

export const postActionListQueueTags = os
  .route({
    method: 'POST',
    path: '/#Action=ListQueueTags',
    description:
      '<p>List all cost allocation tags added to the specified Amazon SQS queue. For an overview, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-tags.html">Tagging Your Amazon SQS Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p> <note> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListQueueTags'), Version: v.literal('2012-11-05') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
