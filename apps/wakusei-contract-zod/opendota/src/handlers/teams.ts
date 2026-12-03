import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamId = os.getTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdMatches = os.getTeamsTeamIdMatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdPlayers = os.getTeamsTeamIdPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdHeroes = os.getTeamsTeamIdHeroes.handler(async ({ input }) => { throw new Error('Not implemented') })
