import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChargeMetricsDataChargeMetrics = os.getChargeMetricsDataChargeMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChargeMetricsDataChargeMetricsDiscountAllocationDetail =
  os.getChargeMetricsDataChargeMetricsDiscountAllocationDetail.handler(async ({ input }) => { throw new Error('Not implemented') })
