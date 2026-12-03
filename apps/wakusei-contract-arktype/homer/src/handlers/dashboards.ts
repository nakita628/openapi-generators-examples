import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDashboards = os.getDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDashboards = os.postDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardsDashboardId = os.getDashboardsDashboardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDashboardsDashboardId = os.putDashboardsDashboardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDashboardsDashboardId = os.deleteDashboardsDashboardId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
