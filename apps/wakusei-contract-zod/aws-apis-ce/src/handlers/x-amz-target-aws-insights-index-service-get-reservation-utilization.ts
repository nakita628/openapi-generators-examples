import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSInsightsIndexServiceGetReservationUtilization =
  os.postXAmzTargetAWSInsightsIndexServiceGetReservationUtilization.handler(async ({ input }) => { throw new Error('Not implemented') })
