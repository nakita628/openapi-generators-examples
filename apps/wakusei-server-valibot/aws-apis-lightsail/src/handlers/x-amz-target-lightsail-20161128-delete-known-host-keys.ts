import { os } from '@orpc/server'
import { DeleteKnownHostKeysRequestSchema, DeleteKnownHostKeysResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteKnownHostKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys',
    description:
      '<p>Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or RDP clients to connect to the instance after a host key mismatch.</p> <important> <p>Perform this operation only if you were expecting the host key or certificate mismatch or if you are familiar with the new host key or certificate on the instance. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-troubleshooting-browser-based-ssh-rdp-client-connection">Troubleshooting connection issues when using the Amazon Lightsail browser-based SSH or RDP client</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteKnownHostKeysRequestSchema)
  .output(DeleteKnownHostKeysResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
