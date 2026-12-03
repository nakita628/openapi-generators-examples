import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetNetworkInsightsAccessScopeAnalysisFindings = os
  .route({
    method: 'GET',
    path: '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    description: 'Gets the findings for the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    type({
      NetworkInsightsAccessScopeAnalysisId: type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetNetworkInsightsAccessScopeAnalysisFindings'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetNetworkInsightsAccessScopeAnalysisFindings = os
  .route({
    method: 'POST',
    path: '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    description: 'Gets the findings for the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'GetNetworkInsightsAccessScopeAnalysisFindings'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
