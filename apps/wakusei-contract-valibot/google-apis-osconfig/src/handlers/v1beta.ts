import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1betaInstanceLookupEffectiveGuestPolicy =
  os.postV1betaInstanceLookupEffectiveGuestPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameCancel = os.postV1betaNameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNamePause = os.postV1betaNamePause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameResume = os.postV1betaNameResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentGuestPolicies = os.getV1betaParentGuestPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentGuestPolicies = os.postV1betaParentGuestPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentInstanceDetails = os.getV1betaParentInstanceDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentPatchDeployments = os.getV1betaParentPatchDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentPatchDeployments = os.postV1betaParentPatchDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentPatchJobs = os.getV1betaParentPatchJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentPatchJobsExecute = os.postV1betaParentPatchJobsExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
