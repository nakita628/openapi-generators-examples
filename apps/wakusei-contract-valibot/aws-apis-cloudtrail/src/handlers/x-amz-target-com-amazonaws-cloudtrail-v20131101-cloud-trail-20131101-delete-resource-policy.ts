import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicy =
  os.postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicy.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
