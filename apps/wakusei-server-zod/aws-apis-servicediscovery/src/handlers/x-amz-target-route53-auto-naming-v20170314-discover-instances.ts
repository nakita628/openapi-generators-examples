import { os } from '@orpc/server'
import { DiscoverInstancesRequestSchema, DiscoverInstancesResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314DiscoverInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
    description:
      'Discovers registered instances for a specified namespace and service. You can use <code>DiscoverInstances</code> to discover instances for any type of namespace. For public and private DNS namespaces, you can also use DNS queries to discover instances.',
    successDescription: 'Success',
  })
  .input(DiscoverInstancesRequestSchema)
  .output(DiscoverInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
