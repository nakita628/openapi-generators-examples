import { os } from '@orpc/server'
import {
  UpdateLoadBalancerAttributeRequestSchema,
  UpdateLoadBalancerAttributeResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128UpdateLoadBalancerAttribute = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute',
    description:
      '<p>Updates the specified attribute for a load balancer. You can only update one attribute at a time.</p> <p>The <code>update load balancer attribute</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateLoadBalancerAttributeRequestSchema)
  .output(UpdateLoadBalancerAttributeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
