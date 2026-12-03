import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, TrafficMirrorFilterIdSchema } from '../components'

export const getActionDescribeTrafficMirrorFilters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTrafficMirrorFilters',
    description: 'Describes one or more Traffic Mirror filters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TrafficMirrorFilterId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TrafficMirrorFilterIdSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeTrafficMirrorFilters'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTrafficMirrorFilters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTrafficMirrorFilters',
    description: 'Describes one or more Traffic Mirror filters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeTrafficMirrorFilters'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
