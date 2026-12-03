import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSShineFrontendService20170701ListTagsForResource =
  os.postXAmzTargetAWSShineFrontendService20170701ListTagsForResource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
