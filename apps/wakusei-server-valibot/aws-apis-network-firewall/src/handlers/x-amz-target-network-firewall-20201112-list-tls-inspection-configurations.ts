import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTLSInspectionConfigurationsResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    description:
      'Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListTLSInspectionConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
