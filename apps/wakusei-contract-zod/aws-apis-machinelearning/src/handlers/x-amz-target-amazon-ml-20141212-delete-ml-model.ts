import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonML20141212DeleteMLModel =
  os.postXAmzTargetAmazonML20141212DeleteMLModel.handler(async ({ input }) => { throw new Error('Not implemented') })
