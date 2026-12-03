import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInsightsAnalysisIdSchema } from '../components'

export const getActionDescribeNetworkInsightsAnalyses = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsAnalyses',
    description: 'Describes one or more of your network insights analyses.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsAnalysisId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(NetworkInsightsAnalysisIdSchema, z.any())),
        )
        .exactOptional(),
      NetworkInsightsPathId: z.string().exactOptional(),
      AnalysisStartTime: z.iso.datetime({ offset: true }).exactOptional(),
      AnalysisEndTime: z.iso.datetime({ offset: true }).exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInsightsAnalyses'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInsightsAnalyses = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInsightsAnalyses',
    description: 'Describes one or more of your network insights analyses.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInsightsAnalyses'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
