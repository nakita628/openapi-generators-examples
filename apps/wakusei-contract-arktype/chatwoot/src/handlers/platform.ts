import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPlatformApiV1Accounts = os.postPlatformApiV1Accounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlatformApiV1AccountsAccountId = os.getPlatformApiV1AccountsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlatformApiV1AccountsAccountId = os.deletePlatformApiV1AccountsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPlatformApiV1AccountsAccountId = os.patchPlatformApiV1AccountsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlatformApiV1AccountsAccountIdAccountUsers =
  os.getPlatformApiV1AccountsAccountIdAccountUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlatformApiV1AccountsAccountIdAccountUsers =
  os.postPlatformApiV1AccountsAccountIdAccountUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlatformApiV1AccountsAccountIdAccountUsers =
  os.deletePlatformApiV1AccountsAccountIdAccountUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlatformApiV1AgentBots = os.getPlatformApiV1AgentBots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlatformApiV1AgentBots = os.postPlatformApiV1AgentBots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlatformApiV1AgentBotsId = os.getPlatformApiV1AgentBotsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlatformApiV1AgentBotsId = os.deletePlatformApiV1AgentBotsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPlatformApiV1AgentBotsId = os.patchPlatformApiV1AgentBotsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlatformApiV1Users = os.postPlatformApiV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlatformApiV1UsersId = os.getPlatformApiV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlatformApiV1UsersId = os.deletePlatformApiV1UsersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPlatformApiV1UsersId = os.patchPlatformApiV1UsersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlatformApiV1UsersIdLogin = os.getPlatformApiV1UsersIdLogin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlatformApiV1UsersIdToken = os.postPlatformApiV1UsersIdToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
