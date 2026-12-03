import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAgentWorkersCreateAgentToken = os.postAgentWorkersCreateAgentToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAgentWorkersBlacklistToken = os.postAgentWorkersBlacklistToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAgentWorkersRemoveBlacklistToken = os.postAgentWorkersRemoveBlacklistToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAgentWorkersListBlacklistedTokens = os.getAgentWorkersListBlacklistedTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAgentWorkersGetMinVersion = os.getAgentWorkersGetMinVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
