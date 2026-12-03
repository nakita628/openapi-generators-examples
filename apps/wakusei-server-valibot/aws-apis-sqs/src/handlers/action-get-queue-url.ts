import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetQueueUrl = os
  .route({
    method: 'GET',
    path: '/#Action=GetQueueUrl',
    description:
      '<p>Returns the URL of an existing Amazon SQS queue.</p> <p>To access a queue that belongs to another AWS account, use the <code>QueueOwnerAWSAccountId</code> parameter to specify the account ID of the queue\'s owner. The queue\'s owner must grant you permission to access the queue. For more information about shared queue access, see <code> <a>AddPermission</a> </code> or see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-writing-an-sqs-policy.html#write-messages-to-shared-queue">Allow Developers to Write Messages to a Shared Queue</a> in the <i>Amazon SQS Developer Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      QueueName: v.string(),
      QueueOwnerAWSAccountId: v.optional(v.string()),
      Action: v.literal('GetQueueUrl'),
      Version: v.literal('2012-11-05'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetQueueUrl = os
  .route({
    method: 'POST',
    path: '/#Action=GetQueueUrl',
    description:
      '<p>Returns the URL of an existing Amazon SQS queue.</p> <p>To access a queue that belongs to another AWS account, use the <code>QueueOwnerAWSAccountId</code> parameter to specify the account ID of the queue\'s owner. The queue\'s owner must grant you permission to access the queue. For more information about shared queue access, see <code> <a>AddPermission</a> </code> or see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-writing-an-sqs-policy.html#write-messages-to-shared-queue">Allow Developers to Write Messages to a Shared Queue</a> in the <i>Amazon SQS Developer Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetQueueUrl'), Version: v.literal('2012-11-05') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
