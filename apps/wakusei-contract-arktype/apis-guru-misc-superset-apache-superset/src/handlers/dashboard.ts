import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDashboard = os.getDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDashboard = os.postDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDashboard = os.deleteDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardInfo = os.getDashboardInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardExport = os.getDashboardExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardFavoriteStatus = os.getDashboardFavoriteStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDashboardImport = os.postDashboardImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardRelatedColumnName = os.getDashboardRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDashboardIdOrSlug = os.getDashboardIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardIdOrSlugCharts = os.getDashboardIdOrSlugCharts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDashboardIdOrSlugDatasets = os.getDashboardIdOrSlugDatasets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDashboardPk = os.putDashboardPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDashboardPk = os.deleteDashboardPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardPkThumbnailDigest = os.getDashboardPkThumbnailDigest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
