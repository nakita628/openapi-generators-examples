import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonML20141212AddTags =
  os.postXAmzTargetAmazonML20141212AddTags.handler(async ({ input }) => { throw new Error('Not implemented') })
