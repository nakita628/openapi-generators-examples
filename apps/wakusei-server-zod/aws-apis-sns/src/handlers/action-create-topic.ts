import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Name: z.string(),
      Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema),
        )
        .exactOptional(),
      DataProtectionPolicy: z.string().exactOptional(),
      Action: z.literal('CreateTopic'),
      Version: z.literal('2010-03-31'),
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
  .input(z.object({ Action: z.literal('CreateTopic'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
