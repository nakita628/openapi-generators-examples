import { os } from '@orpc/server'
import {
  OpenInstancePublicPortsRequestSchema,
  OpenInstancePublicPortsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128OpenInstancePublicPorts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts',
    description:
      '<p>Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol.</p> <p>The <code>OpenInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(OpenInstancePublicPortsRequestSchema)
  .output(OpenInstancePublicPortsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
