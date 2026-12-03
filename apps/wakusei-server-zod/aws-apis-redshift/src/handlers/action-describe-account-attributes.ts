import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionDescribeAccountAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAccountAttributes',
    description: 'Returns a list of attributes attached to an account',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AttributeNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('DescribeAccountAttributes'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAccountAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAccountAttributes',
    description: 'Returns a list of attributes attached to an account',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeAccountAttributes'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
