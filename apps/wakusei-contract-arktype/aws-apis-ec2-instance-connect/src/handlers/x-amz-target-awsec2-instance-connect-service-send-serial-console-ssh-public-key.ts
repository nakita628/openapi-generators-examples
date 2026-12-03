import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey =
  os.postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
