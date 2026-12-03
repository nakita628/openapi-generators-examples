import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamId = os.getTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdMetrics = os.getTeamsTeamIdMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
