import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeStackResource = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackResource',
    description:
      '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.string(),
      LogicalResourceId: v.string(),
      Action: v.literal('DescribeStackResource'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('DescribeStackResource'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
