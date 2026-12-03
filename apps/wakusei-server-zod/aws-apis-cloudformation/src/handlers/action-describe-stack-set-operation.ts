import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeStackSetOperation = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackSetOperation',
    description: 'Returns the description of the specified StackSet operation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z.string(),
      OperationId: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('DescribeStackSetOperation'),
      Version: z.literal('2010-05-15'),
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
    z.object({ Action: z.literal('DescribeStackSetOperation'), Version: z.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
