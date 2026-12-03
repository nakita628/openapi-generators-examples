import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonML20141212Predict =
  os.postXAmzTargetAmazonML20141212Predict.handler(async ({ input }) => { throw new Error('Not implemented') })
