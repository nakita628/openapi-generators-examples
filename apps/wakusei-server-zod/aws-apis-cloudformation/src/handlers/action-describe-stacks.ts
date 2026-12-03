import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeStacks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStacks',
    description:
      "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z.string().exactOptional(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('DescribeStacks'),
      Version: z.literal('2010-05-15'),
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
    z.object({
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeStacks'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
