import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetACMPrivateCAListTags = os.postXAmzTargetACMPrivateCAListTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
