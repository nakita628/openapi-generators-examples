import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta2Name = os.getV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta2Name = os.deleteV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta2Name = os.patchV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2NameLocations = os.getV1beta2NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2ParentAptArtifactsCreate = os.postV1beta2ParentAptArtifactsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ParentAptArtifactsImport = os.postV1beta2ParentAptArtifactsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta2ParentFiles = os.getV1beta2ParentFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2ParentPackages = os.getV1beta2ParentPackages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2ParentRepositories = os.getV1beta2ParentRepositories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ParentRepositories = os.postV1beta2ParentRepositories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta2ParentTags = os.getV1beta2ParentTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2ParentTags = os.postV1beta2ParentTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2ParentVersions = os.getV1beta2ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2ParentYumArtifactsCreate = os.postV1beta2ParentYumArtifactsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ParentYumArtifactsImport = os.postV1beta2ParentYumArtifactsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta2ResourceGetIamPolicy = os.getV1beta2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ResourceSetIamPolicy = os.postV1beta2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2ResourceTestIamPermissions =
  os.postV1beta2ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
