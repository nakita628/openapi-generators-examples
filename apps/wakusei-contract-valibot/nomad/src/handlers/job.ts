import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobJobName = os.getJobJobName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobJobName = os.postJobJobName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteJobJobName = os.deleteJobJobName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobNameAllocations = os.getJobJobNameAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobNameDeployment = os.getJobJobNameDeployment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobNameDeployments = os.getJobJobNameDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobJobNameDispatch = os.postJobJobNameDispatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobJobNameEvaluate = os.postJobJobNameEvaluate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobNameEvaluations = os.getJobJobNameEvaluations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobJobNamePeriodicForce = os.postJobJobNamePeriodicForce.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postJobJobNamePlan = os.postJobJobNamePlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobJobNameRevert = os.postJobJobNameRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobNameScale = os.getJobJobNameScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobJobNameScale = os.postJobJobNameScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobJobNameStable = os.postJobJobNameStable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobNameSummary = os.getJobJobNameSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobNameVersions = os.getJobJobNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
