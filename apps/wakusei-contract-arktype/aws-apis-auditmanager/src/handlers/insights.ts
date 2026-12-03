import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInsights = os.getInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsAssessmentsAssessmentId = os.getInsightsAssessmentsAssessmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsightsControlsByAssessmentControlDomainIdAssessmentId =
  os.getInsightsControlsByAssessmentControlDomainIdAssessmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsControlDomains = os.getInsightsControlDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInsightsControlDomainsByAssessmentAssessmentId =
  os.getInsightsControlDomainsByAssessmentAssessmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsControlsControlDomainId = os.getInsightsControlsControlDomainId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
