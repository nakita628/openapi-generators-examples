import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeams = os.postTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamId = os.getTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsTeamId = os.putTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsTeamId = os.deleteTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdMemberships = os.getTeamsTeamIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsTeamIdMemberships = os.postTeamsTeamIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdMembershipsMembershipId =
  os.getTeamsTeamIdMembershipsMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsTeamIdMembershipsMembershipId =
  os.deleteTeamsTeamIdMembershipsMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTeamsTeamIdMembershipsMembershipId =
  os.patchTeamsTeamIdMembershipsMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTeamsTeamIdMembershipsMembershipIdStatus =
  os.patchTeamsTeamIdMembershipsMembershipIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdPrefs = os.getTeamsTeamIdPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsTeamIdPrefs = os.putTeamsTeamIdPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
