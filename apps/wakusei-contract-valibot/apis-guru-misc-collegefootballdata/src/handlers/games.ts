import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGames = os.getGames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesMedia = os.getGamesMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesPlayers = os.getGamesPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesTeams = os.getGamesTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesWeather = os.getGamesWeather.handler(async ({ input }) => { throw new Error('Not implemented') })
