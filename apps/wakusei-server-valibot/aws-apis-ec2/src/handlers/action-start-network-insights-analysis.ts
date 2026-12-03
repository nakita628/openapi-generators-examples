import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NetworkInsightsPathId: v.string(),
      AdditionalAccount: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      FilterInArn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ResourceArnSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      ClientToken: v.string(),
      Action: v.literal('StartNetworkInsightsAnalysis'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('StartNetworkInsightsAnalysis'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
