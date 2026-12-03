import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonSSMPutInventory = os.postXAmzTargetAmazonSSMPutInventory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
