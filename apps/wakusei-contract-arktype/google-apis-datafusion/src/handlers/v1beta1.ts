import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameLocations = os.getV1beta1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameCancel = os.postV1beta1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameRestart = os.postV1beta1NameRestart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameUpgrade = os.postV1beta1NameUpgrade.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentDnsPeerings = os.getV1beta1ParentDnsPeerings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentDnsPeerings = os.postV1beta1ParentDnsPeerings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentInstances = os.getV1beta1ParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentInstances = os.postV1beta1ParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentNamespaces = os.getV1beta1ParentNamespaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentVersions = os.getV1beta1ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ResourceGetIamPolicy = os.getV1beta1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceRemoveIamPolicy = os.postV1beta1ResourceRemoveIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceSetIamPolicy = os.postV1beta1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceTestIamPermissions =
  os.postV1beta1ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
