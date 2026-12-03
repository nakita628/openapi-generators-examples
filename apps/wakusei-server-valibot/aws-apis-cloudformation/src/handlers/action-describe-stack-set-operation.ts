import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeStackSetOperation = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackSetOperation',
    description: 'Returns the description of the specified StackSet operation.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackSetName: v.string(),
      OperationId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      Action: v.literal('DescribeStackSetOperation'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackSetOperation = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackSetOperation',
    description: 'Returns the description of the specified StackSet operation.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribeStackSetOperation'), Version: v.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
