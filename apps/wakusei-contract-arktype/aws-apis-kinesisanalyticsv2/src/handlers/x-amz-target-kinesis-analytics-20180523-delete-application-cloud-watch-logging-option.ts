import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOption =
  os.postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOption.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
