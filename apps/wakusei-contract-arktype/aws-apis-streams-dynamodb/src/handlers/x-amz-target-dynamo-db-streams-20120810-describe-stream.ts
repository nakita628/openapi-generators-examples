import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDynamoDBStreams20120810DescribeStream =
  os.postXAmzTargetDynamoDBStreams20120810DescribeStream.handler(async ({ input }) => { throw new Error('Not implemented') })
