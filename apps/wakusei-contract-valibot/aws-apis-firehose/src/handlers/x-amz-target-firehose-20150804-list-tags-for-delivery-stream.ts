import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetFirehose20150804ListTagsForDeliveryStream =
  os.postXAmzTargetFirehose20150804ListTagsForDeliveryStream.handler(async ({ input }) => { throw new Error('Not implemented') })
