import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsTeamGidCustomFieldSettings = os.getTeamsTeamGidCustomFieldSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamGidProjectTemplates = os.getTeamsTeamGidProjectTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamGidProjects = os.getTeamsTeamGidProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamsTeamGidProjects = os.postTeamsTeamGidProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamGidTeamMemberships = os.getTeamsTeamGidTeamMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeams = os.postTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamGid = os.getTeamsTeamGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsTeamGid = os.putTeamsTeamGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamsTeamGidAddUser = os.postTeamsTeamGidAddUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamsTeamGidRemoveUser = os.postTeamsTeamGidRemoveUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamGidUsers = os.getTeamsTeamGidUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
