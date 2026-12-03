import { os } from '@orpc/server'
import * as z from 'zod'
import { StackInstanceFilterSchema } from '../components'

export const getActionListStackInstances = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackInstances',
    description:
      'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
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
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StackInstanceFilterSchema).max(3),
        )
        .exactOptional(),
      StackInstanceAccount: z
        .string()
        .regex(/^[0-9]{12}$/)
        .exactOptional(),
      StackInstanceRegion: z
        .string()
        .regex(/^[a-zA-Z0-9-]{1,128}$/)
        .exactOptional(),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('ListStackInstances'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackInstances = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackInstances',
    description:
      'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListStackInstances'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
