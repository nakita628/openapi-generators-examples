import { os } from '@orpc/server'
import * as z from 'zod'
import { ActionSchema, DelegateSchema } from '../components'

export const getActionAddPermission = os
  .route({
    method: 'GET',
    path: '/#Action=AddPermission',
    description:
      "<p>Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      TopicArn: z.string(),
      Label: z.string(),
      AWSAccountId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DelegateSchema),
      ),
      ActionName: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ActionSchema),
      ),
      Action: z.literal('AddPermission'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddPermission = os
  .route({
    method: 'POST',
    path: '/#Action=AddPermission',
    description:
      "<p>Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('AddPermission'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
