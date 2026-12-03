import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeStackSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackSet',
    description: 'Returns the description of the specified StackSet.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackSetName: v.string(),
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      Action: v.literal('DescribeStackSet'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackSet = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackSet',
    description: 'Returns the description of the specified StackSet.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DescribeStackSet'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
