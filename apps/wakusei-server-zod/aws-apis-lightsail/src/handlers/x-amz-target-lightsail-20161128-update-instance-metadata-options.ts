import { os } from '@orpc/server'
import {
  UpdateInstanceMetadataOptionsRequestSchema,
  UpdateInstanceMetadataOptionsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128UpdateInstanceMetadataOptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions',
    description:
      'Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance. When you modify the parameters on a running instance, the <code>GetInstance</code> or <code>GetInstances</code> API operation initially responds with a state of <code>pending</code>. After the parameter modifications are successfully applied, the state changes to <code>applied</code> in subsequent <code>GetInstance</code> or <code>GetInstances</code> API calls. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-instance-metadata-service">Use IMDSv2 with an Amazon Lightsail instance</a> in the <i>Amazon Lightsail Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(UpdateInstanceMetadataOptionsRequestSchema)
  .output(UpdateInstanceMetadataOptionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
