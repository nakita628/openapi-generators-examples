import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TopicArn: type('string'),
      Label: type('string'),
      AWSAccountId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DelegateSchema).array(),
      ),
      ActionName: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ActionSchema).array(),
      ),
      Action: type("'AddPermission'"),
      Version: type("'2010-03-31'"),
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
  .input(type({ Action: type("'AddPermission'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
