import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128DeleteKeyPair =
  os.postXAmzTargetLightsail20161128DeleteKeyPair.handler(async ({ input }) => { throw new Error('Not implemented') })
