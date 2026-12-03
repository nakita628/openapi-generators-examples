import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Catalogs = os.getV1beta1Catalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1Catalogs = os.postV1beta1Catalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1Operations = os.getV1beta1Operations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameCancel = os.postV1beta1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameCopy = os.postV1beta1NameCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameUndelete = os.postV1beta1NameUndelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentAssociations = os.getV1beta1ParentAssociations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentAssociations = os.postV1beta1ParentAssociations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentProducts = os.getV1beta1ParentProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentProducts = os.postV1beta1ParentProducts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentVersions = os.getV1beta1ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentVersions = os.postV1beta1ParentVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ProductIconsUpload = os.postV1beta1ProductIconsUpload.handler(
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
