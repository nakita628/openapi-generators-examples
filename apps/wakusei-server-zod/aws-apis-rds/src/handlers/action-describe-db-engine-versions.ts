import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeDBEngineVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBEngineVersions',
    description: 'Returns a list of the available DB engines.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Engine: z.string().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      DBParameterGroupFamily: z.string().exactOptional(),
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
      DefaultOnly: z.stringbool().exactOptional(),
      ListSupportedCharacterSets: z.stringbool().exactOptional(),
      ListSupportedTimezones: z.stringbool().exactOptional(),
      IncludeAll: z.stringbool().exactOptional(),
      Action: z.literal('DescribeDBEngineVersions'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBEngineVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBEngineVersions',
    description: 'Returns a list of the available DB engines.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDBEngineVersions'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
