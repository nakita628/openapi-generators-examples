import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionDescribeEngineDefaultParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified database engine.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBParameterGroupFamily: v.string(),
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
      Action: v.literal('DescribeEngineDefaultParameters'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEngineDefaultParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified database engine.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeEngineDefaultParameters'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
