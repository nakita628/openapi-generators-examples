import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPpaGames = os.getPpaGames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPpaPlayersGames = os.getPpaPlayersGames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPpaPlayersSeason = os.getPpaPlayersSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPpaPredicted = os.getPpaPredicted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPpaTeams = os.getPpaTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
