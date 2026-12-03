import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQuery =
  os.postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQuery.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
