import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStores = os.getStores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStores = os.postStores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoresStoreId = os.getStoresStoreId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchStoresStoreId = os.patchStoresStoreId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoresStoreIdTerminalLogos = os.getStoresStoreIdTerminalLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchStoresStoreIdTerminalLogos = os.patchStoresStoreIdTerminalLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoresStoreIdTerminalSettings = os.getStoresStoreIdTerminalSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchStoresStoreIdTerminalSettings = os.patchStoresStoreIdTerminalSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoresStoreIdTerminalThemesUnapply =
  os.postStoresStoreIdTerminalThemesUnapply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoresStoreIdTerminalThemesIdApply =
  os.postStoresStoreIdTerminalThemesIdApply.handler(async ({ input }) => { throw new Error('Not implemented') })
