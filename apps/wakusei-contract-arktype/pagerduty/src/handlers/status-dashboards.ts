import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatusDashboards = os.getStatusDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusDashboardsId = os.getStatusDashboardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusDashboardsIdServiceImpacts = os.getStatusDashboardsIdServiceImpacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatusDashboardsUrlSlugsUrlSlug = os.getStatusDashboardsUrlSlugsUrlSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatusDashboardsUrlSlugsUrlSlugServiceImpacts =
  os.getStatusDashboardsUrlSlugsUrlSlugServiceImpacts.handler(async ({ input }) => { throw new Error('Not implemented') })
