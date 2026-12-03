import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRemovePermission = os
  .route({
    method: 'GET',
    path: '/#Action=RemovePermission',
    description:
      "<p>Removes a statement from a topic's access control policy.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      TopicArn: v.string(),
      Label: v.string(),
      Action: v.literal('RemovePermission'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemovePermission = os
  .route({
    method: 'POST',
    path: '/#Action=RemovePermission',
    description:
      "<p>Removes a statement from a topic's access control policy.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('RemovePermission'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
