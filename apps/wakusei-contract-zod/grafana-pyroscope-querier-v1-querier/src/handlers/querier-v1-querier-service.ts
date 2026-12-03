import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQuerierV1QuerierServiceAnalyzeQuery =
  os.postQuerierV1QuerierServiceAnalyzeQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceDiff = os.postQuerierV1QuerierServiceDiff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuerierV1QuerierServiceGetProfileStats =
  os.postQuerierV1QuerierServiceGetProfileStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceLabelNames =
  os.postQuerierV1QuerierServiceLabelNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceLabelValues =
  os.postQuerierV1QuerierServiceLabelValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceProfileTypes =
  os.postQuerierV1QuerierServiceProfileTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceQueryAnomalies =
  os.postQuerierV1QuerierServiceQueryAnomalies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceSelectHeatmap =
  os.postQuerierV1QuerierServiceSelectHeatmap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceSelectMergeProfile =
  os.postQuerierV1QuerierServiceSelectMergeProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceSelectMergeSpanProfile =
  os.postQuerierV1QuerierServiceSelectMergeSpanProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceSelectMergeStacktraces =
  os.postQuerierV1QuerierServiceSelectMergeStacktraces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceSelectSeries =
  os.postQuerierV1QuerierServiceSelectSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuerierV1QuerierServiceSeries = os.postQuerierV1QuerierServiceSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
