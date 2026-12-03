import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alphaName = os.getV1alphaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alphaName = os.deleteV1alphaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1alphaName = os.patchV1alphaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alphaNameTestNotify = os.postV1alphaNameTestNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alphaParentInstances = os.getV1alphaParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alphaParentInstances = os.postV1alphaParentInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1alphaParentWorkerpools = os.getV1alphaParentWorkerpools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alphaParentWorkerpools = os.postV1alphaParentWorkerpools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
