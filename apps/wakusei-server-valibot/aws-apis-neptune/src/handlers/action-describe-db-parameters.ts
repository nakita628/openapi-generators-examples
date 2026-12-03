import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionDescribeDBParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBParameters',
    description: 'Returns the detailed parameter list for a particular DB parameter group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBParameterGroupName: v.string(),
      Source: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeDBParameters'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBParameters',
    description: 'Returns the detailed parameter list for a particular DB parameter group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeDBParameters'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
