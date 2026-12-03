import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonML20141212UpdateMLModel =
  os.postXAmzTargetAmazonML20141212UpdateMLModel.handler(async ({ input }) => { throw new Error('Not implemented') })
