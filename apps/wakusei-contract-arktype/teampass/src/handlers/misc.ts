import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMiscRefreshExtensionSettings = os.getMiscRefreshExtensionSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMiscRefreshExtensionSettings = os.postMiscRefreshExtensionSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
