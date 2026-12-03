import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameLocations = os.getV1beta1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameAccess = os.getV1beta1NameAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameDestroy = os.postV1beta1NameDestroy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameDisable = os.postV1beta1NameDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameEnable = os.postV1beta1NameEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentSecrets = os.getV1beta1ParentSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentSecrets = os.postV1beta1ParentSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentVersions = os.getV1beta1ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentAddVersion = os.postV1beta1ParentAddVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ResourceGetIamPolicy = os.getV1beta1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceSetIamPolicy = os.postV1beta1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceTestIamPermissions =
  os.postV1beta1ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
