import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDAXV3UntagResource =
  os.postXAmzTargetAmazonDAXV3UntagResource.handler(async ({ input }) => { throw new Error('Not implemented') })
