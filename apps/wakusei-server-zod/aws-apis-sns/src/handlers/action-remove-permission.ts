import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRemovePermission = os
  .route({
    method: 'GET',
    path: '/#Action=RemovePermission',
    description:
      "<p>Removes a statement from a topic's access control policy.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      TopicArn: z.string(),
      Label: z.string(),
      Action: z.literal('RemovePermission'),
      Version: z.literal('2010-03-31'),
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
  .input(z.object({ Action: z.literal('RemovePermission'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
