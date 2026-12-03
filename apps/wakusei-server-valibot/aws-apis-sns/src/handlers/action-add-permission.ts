import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TopicArn: v.string(),
      Label: v.string(),
      AWSAccountId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DelegateSchema),
      ),
      ActionName: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ActionSchema),
      ),
      Action: v.literal('AddPermission'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('AddPermission'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
