import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscribedSkus = os.getSubscribedSkus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscribedSkus = os.postSubscribedSkus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscribedSkusSubscribedSkuId = os.getSubscribedSkusSubscribedSkuId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubscribedSkusSubscribedSkuId = os.deleteSubscribedSkusSubscribedSkuId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubscribedSkusSubscribedSkuId = os.patchSubscribedSkusSubscribedSkuId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
