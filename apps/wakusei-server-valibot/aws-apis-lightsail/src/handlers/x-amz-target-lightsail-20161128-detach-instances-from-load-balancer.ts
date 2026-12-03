import { os } from '@orpc/server'
import {
  DetachInstancesFromLoadBalancerRequestSchema,
  DetachInstancesFromLoadBalancerResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer',
    description:
      '<p>Detaches the specified instances from a Lightsail load balancer.</p> <p>This operation waits until the instances are no longer needed before they are detached from the load balancer.</p> <p>The <code>detach instances from load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DetachInstancesFromLoadBalancerRequestSchema)
  .output(DetachInstancesFromLoadBalancerResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
