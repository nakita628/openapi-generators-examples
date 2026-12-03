import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResources = os.getResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResources = os.postResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesId = os.getResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putResourcesId = os.putResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteResourcesId = os.deleteResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchResourcesId = os.patchResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesResourceIdPoolMembers = os.getResourcesResourceIdPoolMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putResourcesResourceIdPoolMembers = os.putResourcesResourceIdPoolMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchResourcesResourceIdPoolMembers = os.patchResourcesResourceIdPoolMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
