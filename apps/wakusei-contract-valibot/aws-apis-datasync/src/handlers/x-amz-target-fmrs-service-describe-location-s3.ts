import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetFmrsServiceDescribeLocationS3 =
  os.postXAmzTargetFmrsServiceDescribeLocationS3.handler(async ({ input }) => { throw new Error('Not implemented') })
