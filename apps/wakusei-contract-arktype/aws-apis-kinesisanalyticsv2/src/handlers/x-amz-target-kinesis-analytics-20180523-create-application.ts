import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesisAnalytics20180523CreateApplication =
  os.postXAmzTargetKinesisAnalytics20180523CreateApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
