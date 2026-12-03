import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDAXV3DecreaseReplicationFactor =
  os.postXAmzTargetAmazonDAXV3DecreaseReplicationFactor.handler(async ({ input }) => { throw new Error('Not implemented') })
