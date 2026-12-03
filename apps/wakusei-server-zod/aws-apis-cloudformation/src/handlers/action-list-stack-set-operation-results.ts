import { os } from '@orpc/server'
import * as z from 'zod'
import { OperationResultFilterSchema } from '../components'

export const getActionListStackSetOperationResults = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackSetOperationResults',
    description: 'Returns summary information about the results of a stack set operation.',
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
      NextToken: z.string().min(1).max(1024).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(OperationResultFilterSchema).max(1),
        )
        .exactOptional(),
      Action: z.literal('ListStackSetOperationResults'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackSetOperationResults = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackSetOperationResults',
    description: 'Returns summary information about the results of a stack set operation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListStackSetOperationResults'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
