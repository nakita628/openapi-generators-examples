import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDashboards = os.getDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDashboards = os.postDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardsDashboardID = os.getDashboardsDashboardID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDashboardsDashboardID = os.deleteDashboardsDashboardID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDashboardsDashboardID = os.patchDashboardsDashboardID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDashboardsDashboardIDCells = os.postDashboardsDashboardIDCells.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDashboardsDashboardIDCells = os.putDashboardsDashboardIDCells.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDashboardsDashboardIDCellsCellID =
  os.deleteDashboardsDashboardIDCellsCellID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDashboardsDashboardIDCellsCellID =
  os.patchDashboardsDashboardIDCellsCellID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardsDashboardIDCellsCellIDView =
  os.getDashboardsDashboardIDCellsCellIDView.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDashboardsDashboardIDCellsCellIDView =
  os.patchDashboardsDashboardIDCellsCellIDView.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardsDashboardIDLabels = os.getDashboardsDashboardIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDashboardsDashboardIDLabels = os.postDashboardsDashboardIDLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDashboardsDashboardIDLabelsLabelID =
  os.deleteDashboardsDashboardIDLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardsDashboardIDMembers = os.getDashboardsDashboardIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDashboardsDashboardIDMembers = os.postDashboardsDashboardIDMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDashboardsDashboardIDMembersUserID =
  os.deleteDashboardsDashboardIDMembersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDashboardsDashboardIDOwners = os.getDashboardsDashboardIDOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDashboardsDashboardIDOwners = os.postDashboardsDashboardIDOwners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDashboardsDashboardIDOwnersUserID =
  os.deleteDashboardsDashboardIDOwnersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
