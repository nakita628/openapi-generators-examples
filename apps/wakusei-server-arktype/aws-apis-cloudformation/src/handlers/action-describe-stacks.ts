import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeStacks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStacks',
    description:
      "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    type({
      'StackName?': type('string'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: type("'DescribeStacks'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStacks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStacks',
    description:
      "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      Action: type("'DescribeStacks'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
