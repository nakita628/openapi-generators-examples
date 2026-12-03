import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      NetworkInsightsPathId: type('string'),
      'AdditionalAccount?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'FilterInArn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ResourceArnSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      ClientToken: type('string'),
      Action: type("'StartNetworkInsightsAnalysis'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'StartNetworkInsightsAnalysis'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
