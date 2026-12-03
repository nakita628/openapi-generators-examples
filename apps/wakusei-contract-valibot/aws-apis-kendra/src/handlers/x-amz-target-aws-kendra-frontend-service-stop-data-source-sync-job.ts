import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJob =
  os.postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJob.handler(async ({ input }) => { throw new Error('Not implemented') })
