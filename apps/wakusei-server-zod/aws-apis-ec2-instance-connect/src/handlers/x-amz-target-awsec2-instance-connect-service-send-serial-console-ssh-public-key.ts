import { os } from '@orpc/server'
import {
  SendSerialConsoleSSHPublicKeyRequestSchema,
  SendSerialConsoleSSHPublicKeyResponseSchema,
} from '../components'

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
    description:
      'Pushes an SSH public key to the specified EC2 instance. The key remains for 60 seconds, which gives you 60 seconds to establish a serial console connection to the instance using SSH. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html">EC2 Serial Console</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(SendSerialConsoleSSHPublicKeyRequestSchema)
  .output(SendSerialConsoleSSHPublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
