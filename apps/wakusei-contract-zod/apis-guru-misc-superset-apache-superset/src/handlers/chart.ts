import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChart = os.getChart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChart = os.postChart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChart = os.deleteChart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChartInfo = os.getChartInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChartData = os.postChartData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChartDataCacheKey = os.getChartDataCacheKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChartExport = os.getChartExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChartFavoriteStatus = os.getChartFavoriteStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChartImport = os.postChartImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChartRelatedColumnName = os.getChartRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChartPk = os.getChartPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChartPk = os.putChartPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChartPk = os.deleteChartPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChartPkCacheScreenshot = os.getChartPkCacheScreenshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChartPkData = os.getChartPkData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChartPkScreenshotDigest = os.getChartPkScreenshotDigest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChartPkThumbnailDigest = os.getChartPkThumbnailDigest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
