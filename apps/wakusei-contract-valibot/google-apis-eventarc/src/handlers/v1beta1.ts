import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameLocations = os.getV1beta1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameCancel = os.postV1beta1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentTriggers = os.getV1beta1ParentTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentTriggers = os.postV1beta1ParentTriggers.handler(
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
