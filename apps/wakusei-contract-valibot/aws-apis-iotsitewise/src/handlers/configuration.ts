import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfigurationAccountEncryption = os.getConfigurationAccountEncryption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConfigurationAccountEncryption = os.postConfigurationAccountEncryption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConfigurationAccountStorage = os.getConfigurationAccountStorage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConfigurationAccountStorage = os.postConfigurationAccountStorage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
