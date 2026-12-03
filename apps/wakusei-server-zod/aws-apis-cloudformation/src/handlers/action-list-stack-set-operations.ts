import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListStackSetOperations = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackSetOperations',
    description: 'Returns summary information about operations performed on a stack set.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z.string(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('ListStackSetOperations'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackSetOperations = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackSetOperations',
    description: 'Returns summary information about operations performed on a stack set.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListStackSetOperations'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
