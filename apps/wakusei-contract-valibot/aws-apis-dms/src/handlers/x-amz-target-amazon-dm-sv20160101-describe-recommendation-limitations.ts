import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations =
  os.postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
