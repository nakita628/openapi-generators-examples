import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccessSettingsActivity = os.getAccessSettingsActivity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccessSettingsWhitelist = os.getAccessSettingsWhitelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccessSettingsWhitelist = os.postAccessSettingsWhitelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccessSettingsWhitelist = os.deleteAccessSettingsWhitelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccessSettingsWhitelistRuleId = os.getAccessSettingsWhitelistRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccessSettingsWhitelistRuleId = os.deleteAccessSettingsWhitelistRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
