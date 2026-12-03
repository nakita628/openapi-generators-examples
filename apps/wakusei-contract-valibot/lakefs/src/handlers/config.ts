import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfig = os.getConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigVersion = os.getConfigVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigStorage = os.getConfigStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigGarbageCollection = os.getConfigGarbageCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
