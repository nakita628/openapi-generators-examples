import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetTopicAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=SetTopicAttributes',
    description:
      '<p>Allows a topic owner to set an attribute of the topic to a new value.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TopicArn: z.string(),
      AttributeName: z.string(),
      AttributeValue: z.string().exactOptional(),
      Action: z.literal('SetTopicAttributes'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetTopicAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=SetTopicAttributes',
    description:
      '<p>Allows a topic owner to set an attribute of the topic to a new value.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('SetTopicAttributes'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
