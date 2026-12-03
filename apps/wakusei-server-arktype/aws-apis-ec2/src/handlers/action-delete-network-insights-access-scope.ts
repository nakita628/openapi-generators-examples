import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNetworkInsightsAccessScope = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAccessScope',
    description: 'Deletes the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkInsightsAccessScopeId: type('string'),
      Action: type("'DeleteNetworkInsightsAccessScope'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsAccessScope = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsAccessScope',
    description: 'Deletes the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DeleteNetworkInsightsAccessScope'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
