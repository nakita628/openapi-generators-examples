import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettingsTeams202609 = os.getSettingsTeams202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsTeams202609 = os.postSettingsTeams202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsTeams202609TeamId = os.getSettingsTeams202609TeamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSettingsTeams202609TeamId = os.deleteSettingsTeams202609TeamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsTeams202609TeamId = os.patchSettingsTeams202609TeamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsTeams202609TeamIdMembers = os.getSettingsTeams202609TeamIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsTeams202609TeamIdMembers = os.postSettingsTeams202609TeamIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsTeams202609TeamIdMembersBatch =
  os.postSettingsTeams202609TeamIdMembersBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsTeams202609TeamIdMembersUserId =
  os.deleteSettingsTeams202609TeamIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
