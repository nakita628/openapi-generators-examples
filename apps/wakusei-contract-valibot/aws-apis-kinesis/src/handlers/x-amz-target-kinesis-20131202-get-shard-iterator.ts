import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesis20131202GetShardIterator =
  os.postXAmzTargetKinesis20131202GetShardIterator.handler(async ({ input }) => { throw new Error('Not implemented') })
