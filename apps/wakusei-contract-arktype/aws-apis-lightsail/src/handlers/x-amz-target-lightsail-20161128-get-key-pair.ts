import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128GetKeyPair =
  os.postXAmzTargetLightsail20161128GetKeyPair.handler(async ({ input }) => { throw new Error('Not implemented') })
