import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alpha1Name = os.getV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alpha1Name = os.deleteV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1alpha1Name = os.patchV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1NameLocations = os.getV1alpha1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1NameOperations = os.getV1alpha1NameOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1NameCancel = os.postV1alpha1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1ParentContactCenters = os.getV1alpha1ParentContactCenters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentContactCenters = os.postV1alpha1ParentContactCenters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alpha1ParentQueryContactCenterQuota =
  os.getV1alpha1ParentQueryContactCenterQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
