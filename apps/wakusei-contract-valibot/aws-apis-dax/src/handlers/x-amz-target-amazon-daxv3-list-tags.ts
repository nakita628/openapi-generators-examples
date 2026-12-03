import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDAXV3ListTags = os.postXAmzTargetAmazonDAXV3ListTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
