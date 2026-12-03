import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeStackInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackInstance',
    description:
      "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackSetName: v.string(),
      StackInstanceAccount: v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
      StackInstanceRegion: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/)),
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      Action: v.literal('DescribeStackInstance'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('DescribeStackInstance'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
