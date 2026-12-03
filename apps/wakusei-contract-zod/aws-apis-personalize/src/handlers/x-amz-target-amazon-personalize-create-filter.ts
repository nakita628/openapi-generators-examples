import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonPersonalizeCreateFilter =
  os.postXAmzTargetAmazonPersonalizeCreateFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
