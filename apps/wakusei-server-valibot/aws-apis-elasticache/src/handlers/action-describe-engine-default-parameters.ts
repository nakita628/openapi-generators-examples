import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeEngineDefaultParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified cache engine.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheParameterGroupFamily: v.string(),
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
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEngineDefaultParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified cache engine.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeEngineDefaultParameters'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
