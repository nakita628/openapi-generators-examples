import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEdgeConfig = os.getEdgeConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEdgeConfig = os.postEdgeConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeConfigEdgeConfigId = os.getEdgeConfigEdgeConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEdgeConfigEdgeConfigId = os.putEdgeConfigEdgeConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEdgeConfigEdgeConfigId = os.deleteEdgeConfigEdgeConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEdgeConfigEdgeConfigIdItemEdgeConfigItemKey =
  os.getEdgeConfigEdgeConfigIdItemEdgeConfigItemKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeConfigEdgeConfigIdItems = os.getEdgeConfigEdgeConfigIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEdgeConfigEdgeConfigIdItems = os.patchEdgeConfigEdgeConfigIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEdgeConfigEdgeConfigIdToken = os.postEdgeConfigEdgeConfigIdToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEdgeConfigEdgeConfigIdTokenToken = os.getEdgeConfigEdgeConfigIdTokenToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEdgeConfigEdgeConfigIdTokens = os.getEdgeConfigEdgeConfigIdTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEdgeConfigEdgeConfigIdTokens = os.deleteEdgeConfigEdgeConfigIdTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
