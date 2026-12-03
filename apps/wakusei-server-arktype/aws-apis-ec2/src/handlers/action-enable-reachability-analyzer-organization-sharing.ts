import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionEnableReachabilityAnalyzerOrganizationSharing = os
  .route({
    method: 'GET',
    path: '/#Action=EnableReachabilityAnalyzerOrganizationSharing',
    description:
      '<p>Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization.</p> <p>After you establish a trust relationship, a user in the management account or a delegated administrator account can run a cross-account analysis using resources from the member accounts.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'EnableReachabilityAnalyzerOrganizationSharing'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'EnableReachabilityAnalyzerOrganizationSharing'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
