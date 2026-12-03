import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminTeamsTeamIDSandboxesKill = os.postAdminTeamsTeamIDSandboxesKill.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminSandboxesRunningCounts = os.getAdminSandboxesRunningCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminSandboxesSandboxID = os.getAdminSandboxesSandboxID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminTeamsTeamIDBuildsCancel = os.postAdminTeamsTeamIDBuildsCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminTeamsTeamIDApiKeys = os.getAdminTeamsTeamIDApiKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminTeamsTeamIDApiKeys = os.postAdminTeamsTeamIDApiKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminTeamsTeamIDApiKeysApiKeyID =
  os.deleteAdminTeamsTeamIDApiKeysApiKeyID.handler(async ({ input }) => { throw new Error('Not implemented') })
