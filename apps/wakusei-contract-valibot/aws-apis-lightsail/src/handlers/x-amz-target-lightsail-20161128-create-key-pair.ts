import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128CreateKeyPair =
  os.postXAmzTargetLightsail20161128CreateKeyPair.handler(async ({ input }) => { throw new Error('Not implemented') })
