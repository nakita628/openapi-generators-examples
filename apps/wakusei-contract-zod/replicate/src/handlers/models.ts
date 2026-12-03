import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getModels = os.getModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModels = os.postModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModelsModelOwnerModelName = os.getModelsModelOwnerModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteModelsModelOwnerModelName = os.deleteModelsModelOwnerModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchModelsModelOwnerModelName = os.patchModelsModelOwnerModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModelsModelOwnerModelNameExamples = os.getModelsModelOwnerModelNameExamples.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModelsModelOwnerModelNamePredictions =
  os.postModelsModelOwnerModelNamePredictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModelsModelOwnerModelNameReadme = os.getModelsModelOwnerModelNameReadme.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModelsModelOwnerModelNameVersions = os.getModelsModelOwnerModelNameVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModelsModelOwnerModelNameVersionsVersionId =
  os.getModelsModelOwnerModelNameVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteModelsModelOwnerModelNameVersionsVersionId =
  os.deleteModelsModelOwnerModelNameVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModelsModelOwnerModelNameVersionsVersionIdTrainings =
  os.postModelsModelOwnerModelNameVersionsVersionIdTrainings.handler(async ({ input }) => { throw new Error('Not implemented') })
