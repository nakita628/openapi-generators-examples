import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesis20131202DescribeStreamSummary =
  os.postXAmzTargetKinesis20131202DescribeStreamSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
