import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAbandon = os.postV1NameAbandon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAdvance = os.postV1NameAdvance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameApprove = os.postV1NameApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameTerminate = os.postV1NameTerminate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDeliveryPipelines = os.getV1ParentDeliveryPipelines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentDeliveryPipelines = os.postV1ParentDeliveryPipelines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentJobRuns = os.getV1ParentJobRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentReleases = os.getV1ParentReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentReleases = os.postV1ParentReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRollouts = os.getV1ParentRollouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRollouts = os.postV1ParentRollouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentTargets = os.getV1ParentTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentTargets = os.postV1ParentTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RolloutIgnoreJob = os.postV1RolloutIgnoreJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RolloutRetryJob = os.postV1RolloutRetryJob.handler(async ({ input }) => { throw new Error('Not implemented') })
