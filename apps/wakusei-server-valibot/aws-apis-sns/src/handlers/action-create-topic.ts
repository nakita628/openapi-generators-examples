import { os } from '@orpc/server'
import * as v from 'valibot'
import { AttributeValueSchema, TagSchema } from '../components'

export const getActionCreateTopic = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTopic',
    description:
      'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.string(),
      Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
        ),
      ),
      DataProtectionPolicy: v.optional(v.string()),
      Action: v.literal('CreateTopic'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTopic = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTopic',
    description:
      'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateTopic'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
