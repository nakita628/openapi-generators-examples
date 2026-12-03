import { os } from '@orpc/server'
import {
  GetInstanceAccessDetailsRequestSchema,
  GetInstanceAccessDetailsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetInstanceAccessDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails',
    description:
      '<p>Returns temporary SSH keys you can use to connect to a specific virtual private server, or <i>instance</i>.</p> <p>The <code>get instance access details</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(GetInstanceAccessDetailsRequestSchema)
  .output(GetInstanceAccessDetailsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
