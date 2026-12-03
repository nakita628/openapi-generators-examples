import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DBParameterGroupFamily: z.string(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeEngineDefaultParameters'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeEngineDefaultParameters'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
