import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetMetricStatistics = os.getActionGetMetricStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetMetricStatistics = os.postActionGetMetricStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
