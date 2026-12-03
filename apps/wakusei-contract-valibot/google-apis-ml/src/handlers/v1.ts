import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAddMeasurement = os.postV1NameAddMeasurement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCheckEarlyStoppingState = os.postV1NameCheckEarlyStoppingState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameComplete = os.postV1NameComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameExplain = os.postV1NameExplain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameGetConfig = os.getV1NameGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NamePredict = os.postV1NamePredict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameSetDefault = os.postV1NameSetDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameStop = os.postV1NameStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentJobs = os.getV1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentJobs = os.postV1ParentJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentLocations = os.getV1ParentLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentModels = os.getV1ParentModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentModels = os.postV1ParentModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentStudies = os.getV1ParentStudies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentStudies = os.postV1ParentStudies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentTrials = os.getV1ParentTrials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentTrials = os.postV1ParentTrials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentTrialsListOptimalTrials = os.postV1ParentTrialsListOptimalTrials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentTrialsSuggest = os.postV1ParentTrialsSuggest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentVersions = os.getV1ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentVersions = os.postV1ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
