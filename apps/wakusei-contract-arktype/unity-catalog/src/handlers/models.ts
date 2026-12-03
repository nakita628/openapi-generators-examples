import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getModels = os.getModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModels = os.postModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModelsFullName = os.getModelsFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteModelsFullName = os.deleteModelsFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchModelsFullName = os.patchModelsFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModelsVersions = os.postModelsVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModelsFullNameVersions = os.getModelsFullNameVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModelsFullNameVersionsVersion = os.getModelsFullNameVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteModelsFullNameVersionsVersion = os.deleteModelsFullNameVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchModelsFullNameVersionsVersion = os.patchModelsFullNameVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchModelsFullNameVersionsVersionFinalize =
  os.patchModelsFullNameVersionsVersionFinalize.handler(async ({ input }) => { throw new Error('Not implemented') })
