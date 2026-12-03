import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAssessmentFrameworks = os.postAssessmentFrameworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssessmentFrameworksFrameworkId = os.getAssessmentFrameworksFrameworkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAssessmentFrameworksFrameworkId = os.putAssessmentFrameworksFrameworkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAssessmentFrameworksFrameworkId =
  os.deleteAssessmentFrameworksFrameworkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssessmentFrameworksFrameworkIdShareRequests =
  os.postAssessmentFrameworksFrameworkIdShareRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
