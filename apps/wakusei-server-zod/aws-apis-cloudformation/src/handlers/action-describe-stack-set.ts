import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeStackSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackSet',
    description: 'Returns the description of the specified StackSet.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z.string(),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('DescribeStackSet'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('DescribeStackSet'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
