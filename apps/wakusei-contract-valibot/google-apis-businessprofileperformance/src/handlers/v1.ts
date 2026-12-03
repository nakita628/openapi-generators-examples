import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1LocationFetchMultiDailyMetricsTimeSeries =
  os.getV1LocationFetchMultiDailyMetricsTimeSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameGetDailyMetricsTimeSeries = os.getV1NameGetDailyMetricsTimeSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentSearchkeywordsImpressionsMonthly =
  os.getV1ParentSearchkeywordsImpressionsMonthly.handler(async ({ input }) => { throw new Error('Not implemented') })
