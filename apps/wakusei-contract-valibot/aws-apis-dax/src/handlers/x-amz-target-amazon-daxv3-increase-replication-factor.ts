import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDAXV3IncreaseReplicationFactor =
  os.postXAmzTargetAmazonDAXV3IncreaseReplicationFactor.handler(async ({ input }) => { throw new Error('Not implemented') })
