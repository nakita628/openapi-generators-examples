import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeUsers = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeUsers',
    description: 'Returns a list of users.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Engine: z
        .string()
        .regex(/[a-zA-Z]*/)
        .exactOptional(),
      UserId: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .min(1)
        .exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FilterSchema),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeUsers'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeUsers = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeUsers',
    description: 'Returns a list of users.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeUsers'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
