import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeStacks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStacks',
    description:
      "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.optional(v.string()),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      Action: v.literal('DescribeStacks'),
      Version: v.literal('2010-05-15'),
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
    v.object({
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeStacks'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
