import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource =
  os.postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource.handler(async ({ input }) => { throw new Error('Not implemented') })
