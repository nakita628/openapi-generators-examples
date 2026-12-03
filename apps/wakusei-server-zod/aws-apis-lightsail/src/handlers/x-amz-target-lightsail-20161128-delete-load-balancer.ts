import { os } from '@orpc/server'
import { DeleteLoadBalancerRequestSchema, DeleteLoadBalancerResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer',
    description:
      '<p>Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load balancer is deleted, you will need to create a new load balancer, create a new certificate, and verify domain ownership again.</p> <p>The <code>delete load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteLoadBalancerRequestSchema)
  .output(DeleteLoadBalancerResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
