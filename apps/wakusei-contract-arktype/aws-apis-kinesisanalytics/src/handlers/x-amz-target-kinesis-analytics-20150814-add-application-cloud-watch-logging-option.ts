import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOption =
  os.postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOption.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
