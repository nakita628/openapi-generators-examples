import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionEnableReachabilityAnalyzerOrganizationSharing = os
  .route({
    method: 'GET',
    path: '/#Action=EnableReachabilityAnalyzerOrganizationSharing',
    description:
      '<p>Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization.</p> <p>After you establish a trust relationship, a user in the management account or a delegated administrator account can run a cross-account analysis using resources from the member accounts.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('EnableReachabilityAnalyzerOrganizationSharing'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableReachabilityAnalyzerOrganizationSharing = os
  .route({
    method: 'POST',
    path: '/#Action=EnableReachabilityAnalyzerOrganizationSharing',
    description:
      '<p>Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization.</p> <p>After you establish a trust relationship, a user in the management account or a delegated administrator account can run a cross-account analysis using resources from the member accounts.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('EnableReachabilityAnalyzerOrganizationSharing'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
