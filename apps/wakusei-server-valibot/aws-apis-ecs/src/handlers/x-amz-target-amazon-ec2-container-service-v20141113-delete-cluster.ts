import { os } from '@orpc/server'
import { DeleteClusterRequestSchema, DeleteClusterResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteCluster',
    description:
      "<p>Deletes the specified cluster. The cluster transitions to the <code>INACTIVE</code> state. Clusters with an <code>INACTIVE</code> status might remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on <code>INACTIVE</code> clusters persisting.</p> <p>You must deregister all container instances from this cluster before you may delete it. You can list the container instances in a cluster with <a>ListContainerInstances</a> and deregister them with <a>DeregisterContainerInstance</a>.</p>",
    successDescription: 'Success',
  })
  .input(DeleteClusterRequestSchema)
  .output(DeleteClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
