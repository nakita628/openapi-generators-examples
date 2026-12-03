import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesis20131202DescribeStreamConsumer =
  os.postXAmzTargetKinesis20131202DescribeStreamConsumer.handler(async ({ input }) => { throw new Error('Not implemented') })
