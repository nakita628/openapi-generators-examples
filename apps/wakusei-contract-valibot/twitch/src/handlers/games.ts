import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGamesTop = os.getGamesTop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGames = os.getGames.handler(async ({ input }) => { throw new Error('Not implemented') })
