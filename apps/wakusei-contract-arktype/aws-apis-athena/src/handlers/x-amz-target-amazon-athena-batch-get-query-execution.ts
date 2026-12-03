import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonAthenaBatchGetQueryExecution =
  os.postXAmzTargetAmazonAthenaBatchGetQueryExecution.handler(async ({ input }) => { throw new Error('Not implemented') })
