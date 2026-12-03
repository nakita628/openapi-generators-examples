import { os } from '@orpc/server'
import { SendSSHPublicKeyRequestSchema, SendSSHPublicKeyResponseSchema } from '../components'

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey',
    description:
      'Pushes an SSH public key to the specified EC2 instance for use by the specified user. The key remains for 60 seconds. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Connect-using-EC2-Instance-Connect.html">Connect to your Linux instance using EC2 Instance Connect</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(SendSSHPublicKeyRequestSchema)
  .output(SendSSHPublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
