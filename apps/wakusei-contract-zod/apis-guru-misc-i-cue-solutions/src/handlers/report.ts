import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportPerformanceSkuRationalizationPlanningLevelId =
  os.getReportPerformanceSkuRationalizationPlanningLevelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportPerformancePlanningLevelId = os.getReportPerformancePlanningLevelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportPlanningLevelOrganization = os.getReportPlanningLevelOrganization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportPlanningLevelUser = os.getReportPlanningLevelUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportUser = os.getReportUser.handler(async ({ input }) => { throw new Error('Not implemented') })
