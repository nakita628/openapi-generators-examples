import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentHubs = os.getV1ParentHubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentHubs = os.postV1ParentHubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentInternalRanges = os.getV1ParentInternalRanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentInternalRanges = os.postV1ParentInternalRanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentSpokes = os.getV1ParentSpokes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentSpokes = os.postV1ParentSpokes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
