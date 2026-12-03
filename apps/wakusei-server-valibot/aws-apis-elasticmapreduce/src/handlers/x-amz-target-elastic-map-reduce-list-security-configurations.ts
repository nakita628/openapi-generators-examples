import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListSecurityConfigurationsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListSecurityConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
    description:
      'Lists all the security configurations visible to this account, providing their creation dates and times, and their names. This call returns a maximum of 50 clusters per call, but returns a marker to track the paging of the cluster list across multiple ListSecurityConfigurations calls.',
    successDescription: 'Success',
  })
  .input(v.object({ Marker: v.optional(v.string()) }))
  .output(ListSecurityConfigurationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
