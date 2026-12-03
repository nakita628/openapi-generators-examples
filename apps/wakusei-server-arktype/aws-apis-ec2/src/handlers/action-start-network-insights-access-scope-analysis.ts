import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionStartNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=StartNetworkInsightsAccessScopeAnalysis',
    description: 'Starts analyzing the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    type({
      NetworkInsightsAccessScopeId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      ClientToken: type('string'),
      Action: type("'StartNetworkInsightsAccessScopeAnalysis'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'StartNetworkInsightsAccessScopeAnalysis'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
