import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonAthenaUntagResource =
  os.postXAmzTargetAmazonAthenaUntagResource.handler(async ({ input }) => { throw new Error('Not implemented') })
