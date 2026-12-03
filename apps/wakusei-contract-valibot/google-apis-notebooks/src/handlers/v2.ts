import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameLocations = os.getV2NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameOperations = os.getV2NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameCancel = os.postV2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ResourceGetIamPolicy = os.getV2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceSetIamPolicy = os.postV2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceTestIamPermissions = os.postV2ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
