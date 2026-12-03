import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuditFrameworks = os.getAuditFrameworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuditFrameworks = os.postAuditFrameworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuditReportPlans = os.getAuditReportPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuditReportPlans = os.postAuditReportPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuditFrameworksFrameworkName = os.getAuditFrameworksFrameworkName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAuditFrameworksFrameworkName = os.putAuditFrameworksFrameworkName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuditFrameworksFrameworkName = os.deleteAuditFrameworksFrameworkName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuditReportPlansReportPlanName = os.getAuditReportPlansReportPlanName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAuditReportPlansReportPlanName = os.putAuditReportPlansReportPlanName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuditReportPlansReportPlanName = os.deleteAuditReportPlansReportPlanName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuditReportJobsReportJobId = os.getAuditReportJobsReportJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuditReportJobs = os.getAuditReportJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuditReportJobsReportPlanName = os.postAuditReportJobsReportPlanName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
