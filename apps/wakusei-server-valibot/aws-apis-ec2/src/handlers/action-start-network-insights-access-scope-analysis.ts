import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

export const getActionStartNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=StartNetworkInsightsAccessScopeAnalysis',
    description: 'Starts analyzing the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NetworkInsightsAccessScopeId: v.string(),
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
      Action: v.literal('StartNetworkInsightsAccessScopeAnalysis'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'POST',
    path: '/#Action=StartNetworkInsightsAccessScopeAnalysis',
    description: 'Starts analyzing the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('StartNetworkInsightsAccessScopeAnalysis'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
