import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHeroes = os.getHeroes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHeroesHeroIdMatches = os.getHeroesHeroIdMatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHeroesHeroIdMatchups = os.getHeroesHeroIdMatchups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHeroesHeroIdDurations = os.getHeroesHeroIdDurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHeroesHeroIdPlayers = os.getHeroesHeroIdPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHeroesHeroIdItemPopularity = os.getHeroesHeroIdItemPopularity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
