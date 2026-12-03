import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAivmModels = os.getAivmModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAivmModelsInstall = os.postAivmModelsInstall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAivmModelsAivmModelUuid = os.getAivmModelsAivmModelUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAivmModelsAivmModelUuidLoad = os.postAivmModelsAivmModelUuidLoad.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAivmModelsAivmModelUuidUnload = os.postAivmModelsAivmModelUuidUnload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAivmModelsAivmModelUuidUpdate = os.postAivmModelsAivmModelUuidUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAivmModelsAivmModelUuidUninstall =
  os.deleteAivmModelsAivmModelUuidUninstall.handler(async ({ input }) => { throw new Error('Not implemented') })
