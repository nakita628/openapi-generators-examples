import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    description: 'Deletes the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    type({
      NetworkInsightsAccessScopeAnalysisId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteNetworkInsightsAccessScopeAnalysis'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    description: 'Deletes the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DeleteNetworkInsightsAccessScopeAnalysis'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
