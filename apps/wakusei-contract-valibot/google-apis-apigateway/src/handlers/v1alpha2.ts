import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alpha2Name = os.getV1alpha2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alpha2Name = os.deleteV1alpha2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha2NameLocations = os.getV1alpha2NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha2NameOperations = os.getV1alpha2NameOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha2NameCancel = os.postV1alpha2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha2ResourceGetIamPolicy = os.getV1alpha2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha2ResourceSetIamPolicy = os.postV1alpha2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha2ResourceTestIamPermissions =
  os.postV1alpha2ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
