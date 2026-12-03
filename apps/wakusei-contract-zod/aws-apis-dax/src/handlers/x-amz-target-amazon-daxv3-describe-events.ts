import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDAXV3DescribeEvents =
  os.postXAmzTargetAmazonDAXV3DescribeEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
