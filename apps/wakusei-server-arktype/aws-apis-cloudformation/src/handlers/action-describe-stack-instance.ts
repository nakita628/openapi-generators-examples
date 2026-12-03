import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeStackInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackInstance',
    description:
      "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string'),
      StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
      StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'DescribeStackInstance'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackInstance = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackInstance',
    description:
      "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeStackInstance'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
