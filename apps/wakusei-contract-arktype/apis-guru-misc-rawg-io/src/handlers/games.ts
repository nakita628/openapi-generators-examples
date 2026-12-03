import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGames = os.getGames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesGamePkAdditions = os.getGamesGamePkAdditions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesGamePkDevelopmentTeam = os.getGamesGamePkDevelopmentTeam.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGamesGamePkGameSeries = os.getGamesGamePkGameSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesGamePkParentGames = os.getGamesGamePkParentGames.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGamesGamePkScreenshots = os.getGamesGamePkScreenshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGamesGamePkStores = os.getGamesGamePkStores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesId = os.getGamesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesIdAchievements = os.getGamesIdAchievements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesIdMovies = os.getGamesIdMovies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesIdReddit = os.getGamesIdReddit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesIdSuggested = os.getGamesIdSuggested.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesIdTwitch = os.getGamesIdTwitch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGamesIdYoutube = os.getGamesIdYoutube.handler(async ({ input }) => { throw new Error('Not implemented') })
