import { os } from '@orpc/server'
import {
  PutClusterCapacityProvidersRequestSchema,
  PutClusterCapacityProvidersResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProviders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders',
    description:
      "<p>Modifies the available capacity providers and the default capacity provider strategy for a cluster.</p> <p>You must specify both the available capacity providers and a default capacity provider strategy for the cluster. If the specified cluster has existing capacity providers associated with it, you must specify all existing capacity providers in addition to any new ones you want to add. Any existing capacity providers that are associated with a cluster that are omitted from a <a>PutClusterCapacityProviders</a> API call will be disassociated with the cluster. You can only disassociate an existing capacity provider from a cluster if it's not being used by any existing tasks.</p> <p>When creating a service or running a task on a cluster, if no capacity provider or launch type is specified, then the cluster's default capacity provider strategy is used. We recommend that you define a default capacity provider strategy for your cluster. However, you must specify an empty array (<code>[]</code>) to bypass defining a default strategy.</p>",
    successDescription: 'Success',
  })
  .input(PutClusterCapacityProvidersRequestSchema)
  .output(PutClusterCapacityProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
