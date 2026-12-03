import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInsightsPagesProjectSlugSummary = os.getInsightsPagesProjectSlugSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInsightsPagesProjectSlugSummary = os.postInsightsPagesProjectSlugSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs =
  os.getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsOrgSlugSummary = os.getInsightsOrgSlugSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsightsProjectSlugBranches = os.getInsightsProjectSlugBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsightsProjectSlugFlakyTests = os.getInsightsProjectSlugFlakyTests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsightsProjectSlugWorkflows = os.getInsightsProjectSlugWorkflows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsightsProjectSlugWorkflowsWorkflowName =
  os.getInsightsProjectSlugWorkflowsWorkflowName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsProjectSlugWorkflowsWorkflowNameJobs =
  os.getInsightsProjectSlugWorkflowsWorkflowNameJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsProjectSlugWorkflowsWorkflowNameSummary =
  os.getInsightsProjectSlugWorkflowsWorkflowNameSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsProjectSlugWorkflowsWorkflowNameTestMetrics =
  os.getInsightsProjectSlugWorkflowsWorkflowNameTestMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
