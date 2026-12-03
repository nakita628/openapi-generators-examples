import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReportingCountsIssues = os.postReportingCountsIssues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportingCountsIssuesLatest = os.postReportingCountsIssuesLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportingCountsProjects = os.postReportingCountsProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportingCountsProjectsLatest = os.postReportingCountsProjectsLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportingCountsTests = os.postReportingCountsTests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportingIssues = os.postReportingIssues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportingIssuesLatest = os.postReportingIssuesLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
