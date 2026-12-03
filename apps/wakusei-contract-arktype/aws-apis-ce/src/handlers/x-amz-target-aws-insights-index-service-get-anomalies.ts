import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalies =
  os.postXAmzTargetAWSInsightsIndexServiceGetAnomalies.handler(async ({ input }) => { throw new Error('Not implemented') })
