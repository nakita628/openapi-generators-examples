import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStacks = os.getStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacks = os.postStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStacks = os.deleteStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStacksId = os.getStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStacksId = os.putStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStacksId = os.deleteStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStacksIdAssetsAssetId = os.deleteStacksIdAssetsAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
