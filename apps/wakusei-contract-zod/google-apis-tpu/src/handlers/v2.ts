import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameLocations = os.getV2NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameOperations = os.getV2NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameCancel = os.postV2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameGetGuestAttributes = os.postV2NameGetGuestAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2NameStart = os.postV2NameStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameStop = os.postV2NameStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentAcceleratorTypes = os.getV2ParentAcceleratorTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentNodes = os.getV2ParentNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentNodes = os.postV2ParentNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentRuntimeVersions = os.getV2ParentRuntimeVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ParentGenerateServiceIdentity = os.postV2ParentGenerateServiceIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
