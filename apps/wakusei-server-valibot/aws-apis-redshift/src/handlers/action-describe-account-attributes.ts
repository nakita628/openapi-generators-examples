import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionDescribeAccountAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAccountAttributes',
    description: 'Returns a list of attributes attached to an account',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AttributeNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Action: v.literal('DescribeAccountAttributes'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('DescribeAccountAttributes'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
