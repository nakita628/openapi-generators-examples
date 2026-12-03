import { os } from '@orpc/server'
import {
  CloseInstancePublicPortsRequestSchema,
  CloseInstancePublicPortsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CloseInstancePublicPorts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts',
    description:
      '<p>Closes ports for a specific Amazon Lightsail instance.</p> <p>The <code>CloseInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CloseInstancePublicPortsRequestSchema)
  .output(CloseInstancePublicPortsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
