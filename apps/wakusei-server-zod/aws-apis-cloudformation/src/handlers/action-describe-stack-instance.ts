import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeStackInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackInstance',
    description:
      "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z.string(),
      StackInstanceAccount: z.string().regex(/^[0-9]{12}$/),
      StackInstanceRegion: z.string().regex(/^[a-zA-Z0-9-]{1,128}$/),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('DescribeStackInstance'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('DescribeStackInstance'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
