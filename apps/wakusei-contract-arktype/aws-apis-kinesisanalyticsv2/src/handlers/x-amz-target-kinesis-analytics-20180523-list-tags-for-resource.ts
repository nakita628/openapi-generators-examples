import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesisAnalytics20180523ListTagsForResource =
  os.postXAmzTargetKinesisAnalytics20180523ListTagsForResource.handler(async ({ input }) => { throw new Error('Not implemented') })
