import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsFbs = os.getTeamsFbs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsMatchup = os.getTeamsMatchup.handler(async ({ input }) => { throw new Error('Not implemented') })
