import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInternalFindingsReports = os.getInternalFindingsReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime =
  os.getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime =
  os.getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback =
  os.postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
