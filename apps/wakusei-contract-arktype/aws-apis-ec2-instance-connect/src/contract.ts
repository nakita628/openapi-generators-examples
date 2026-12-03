import { oc } from '@orpc/contract'
import {
  SendSSHPublicKeyRequestSchema,
  SendSSHPublicKeyResponseSchema,
  SendSerialConsoleSSHPublicKeyRequestSchema,
  SendSerialConsoleSSHPublicKeyResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey',
      description:
        'Pushes an SSH public key to the specified EC2 instance for use by the specified user. The key remains for 60 seconds. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Connect-using-EC2-Instance-Connect.html">Connect to your Linux instance using EC2 Instance Connect</a> in the <i>Amazon EC2 User Guide</i>.',
      successDescription: 'Success',
    })
    .input(SendSSHPublicKeyRequestSchema)
    .output(SendSSHPublicKeyResponseSchema),
  postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
      description:
        'Pushes an SSH public key to the specified EC2 instance. The key remains for 60 seconds, which gives you 60 seconds to establish a serial console connection to the instance using SSH. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html">EC2 Serial Console</a> in the <i>Amazon EC2 User Guide</i>.',
      successDescription: 'Success',
    })
    .input(SendSerialConsoleSSHPublicKeyRequestSchema)
    .output(SendSerialConsoleSSHPublicKeyResponseSchema),
}
