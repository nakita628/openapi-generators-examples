import { os } from '@orpc/server'
import {
  AttachInstancesToLoadBalancerRequestSchema,
  AttachInstancesToLoadBalancerResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128AttachInstancesToLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer',
    description:
      '<p>Attaches one or more Lightsail instances to a load balancer.</p> <p>After some time, the instances are attached to the load balancer and the health check status is available.</p> <p>The <code>attach instances to load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(AttachInstancesToLoadBalancerRequestSchema)
  .output(AttachInstancesToLoadBalancerResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
