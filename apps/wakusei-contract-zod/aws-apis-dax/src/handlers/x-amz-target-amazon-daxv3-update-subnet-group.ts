import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDAXV3UpdateSubnetGroup =
  os.postXAmzTargetAmazonDAXV3UpdateSubnetGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
