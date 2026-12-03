import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1beta1EnvironmentCheckUpgrade = os.postV1beta1EnvironmentCheckUpgrade.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1EnvironmentLoadSnapshot = os.postV1beta1EnvironmentLoadSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1EnvironmentSaveSnapshot = os.postV1beta1EnvironmentSaveSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameRestartWebServer = os.postV1beta1NameRestartWebServer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentEnvironments = os.getV1beta1ParentEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentEnvironments = os.postV1beta1ParentEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentImageVersions = os.getV1beta1ParentImageVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
