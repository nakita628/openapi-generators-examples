import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1Name = os.putV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1NameDeleteRevision = os.deleteV1NameDeleteRevision.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NameGetContents = os.getV1NameGetContents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameListRevisions = os.getV1NameListRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameRollback = os.postV1NameRollback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameTagRevision = os.postV1NameTagRevision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentApis = os.getV1ParentApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentApis = os.postV1ParentApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentArtifacts = os.getV1ParentArtifacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentArtifacts = os.postV1ParentArtifacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDeployments = os.getV1ParentDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDeployments = os.postV1ParentDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentInstances = os.postV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentSpecs = os.getV1ParentSpecs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentSpecs = os.postV1ParentSpecs.handler(async ({ input }) => { throw new Error('Not implemented') })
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
