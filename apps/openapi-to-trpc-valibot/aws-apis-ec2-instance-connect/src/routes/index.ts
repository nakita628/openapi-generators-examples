import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyRouter } from './x-amz-target-awsec2-instance-connect-service-send-ssh-public-key'
import { XAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyRouter } from './x-amz-target-awsec2-instance-connect-service-send-serial-console-ssh-public-key'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKey:
    XAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyRouter,
  XAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey:
    XAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyRouter,
})
