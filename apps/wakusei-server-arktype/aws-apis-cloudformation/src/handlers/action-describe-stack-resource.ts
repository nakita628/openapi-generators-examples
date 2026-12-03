import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeStackResource = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackResource',
    description:
      '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      StackName: type('string'),
      LogicalResourceId: type('string'),
      Action: type("'DescribeStackResource'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackResource = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackResource',
    description:
      '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeStackResource'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
