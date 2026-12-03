import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetFirehose20150804DeleteDeliveryStream =
  os.postXAmzTargetFirehose20150804DeleteDeliveryStream.handler(async ({ input }) => { throw new Error('Not implemented') })
