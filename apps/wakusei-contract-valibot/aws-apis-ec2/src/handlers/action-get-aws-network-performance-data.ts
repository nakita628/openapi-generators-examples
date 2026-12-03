import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAwsNetworkPerformanceData =
  os.getActionGetAwsNetworkPerformanceData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetAwsNetworkPerformanceData =
  os.postActionGetAwsNetworkPerformanceData.handler(async ({ input }) => { throw new Error('Not implemented') })
