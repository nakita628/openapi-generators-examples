import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDAXV3DescribeParameters =
  os.postXAmzTargetAmazonDAXV3DescribeParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
