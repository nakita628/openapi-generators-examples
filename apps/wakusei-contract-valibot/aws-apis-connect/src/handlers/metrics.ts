import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetricsCurrentInstanceId = os.postMetricsCurrentInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetricsUserdataInstanceId = os.postMetricsUserdataInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetricsHistoricalInstanceId = os.postMetricsHistoricalInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetricsData = os.postMetricsData.handler(async ({ input }) => { throw new Error('Not implemented') })
