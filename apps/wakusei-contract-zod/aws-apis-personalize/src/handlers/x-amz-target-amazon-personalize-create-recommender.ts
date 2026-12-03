import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonPersonalizeCreateRecommender =
  os.postXAmzTargetAmazonPersonalizeCreateRecommender.handler(async ({ input }) => { throw new Error('Not implemented') })
