import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSecretsmanagerPutSecretValue =
  os.postXAmzTargetSecretsmanagerPutSecretValue.handler(async ({ input }) => { throw new Error('Not implemented') })
