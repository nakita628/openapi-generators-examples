import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionSetTopicAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=SetTopicAttributes',
    description:
      '<p>Allows a topic owner to set an attribute of the topic to a new value.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TopicArn: v.string(),
      AttributeName: v.string(),
      AttributeValue: v.optional(v.string()),
      Action: v.literal('SetTopicAttributes'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('SetTopicAttributes'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
