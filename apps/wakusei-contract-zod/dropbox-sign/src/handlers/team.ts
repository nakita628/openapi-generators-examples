import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putTeamAddMember = os.putTeamAddMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamCreate = os.postTeamCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamDestroy = os.deleteTeamDestroy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeam = os.getTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeam = os.putTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamInfo = os.getTeamInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamInvites = os.getTeamInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamMembersTeamId = os.getTeamMembersTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamRemoveMember = os.postTeamRemoveMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamSettings = os.getTeamSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamSettings = os.postTeamSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamSubTeamsTeamId = os.getTeamSubTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
