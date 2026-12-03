import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNetworkInsightsAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAnalysis',
    description: 'Deletes the specified network insights analysis.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkInsightsAnalysisId: type('string'),
      Action: type("'DeleteNetworkInsightsAnalysis'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsAnalysis = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsAnalysis',
    description: 'Deletes the specified network insights analysis.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteNetworkInsightsAnalysis'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
