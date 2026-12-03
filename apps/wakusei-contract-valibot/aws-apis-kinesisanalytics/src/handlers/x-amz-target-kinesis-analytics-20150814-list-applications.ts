import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesisAnalytics20150814ListApplications =
  os.postXAmzTargetKinesisAnalytics20150814ListApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
