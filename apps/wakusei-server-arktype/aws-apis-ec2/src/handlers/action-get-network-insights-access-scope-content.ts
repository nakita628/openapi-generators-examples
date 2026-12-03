import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetNetworkInsightsAccessScopeContent = os
  .route({
    method: 'GET',
    path: '/#Action=GetNetworkInsightsAccessScopeContent',
    description: 'Gets the content for the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    type({
      NetworkInsightsAccessScopeId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetNetworkInsightsAccessScopeContent'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetNetworkInsightsAccessScopeContent = os
  .route({
    method: 'POST',
    path: '/#Action=GetNetworkInsightsAccessScopeContent',
    description: 'Gets the content for the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'GetNetworkInsightsAccessScopeContent'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
