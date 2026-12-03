import { os } from '@orpc/server'
import * as z from 'zod'
import { ResourceArnSchema, StringSchema, TagSpecificationSchema } from '../components'

export const getActionStartNetworkInsightsAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=StartNetworkInsightsAnalysis',
    description:
      'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsPathId: z.string(),
      AdditionalAccount: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      FilterInArn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ResourceArnSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ClientToken: z.string(),
      Action: z.literal('StartNetworkInsightsAnalysis'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartNetworkInsightsAnalysis = os
  .route({
    method: 'POST',
    path: '/#Action=StartNetworkInsightsAnalysis',
    description:
      'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('StartNetworkInsightsAnalysis'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
