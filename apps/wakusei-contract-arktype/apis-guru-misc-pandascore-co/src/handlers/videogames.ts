import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVideogames = os.getVideogames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideogamesVideogameIdOrSlug = os.getVideogamesVideogameIdOrSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVideogamesVideogameIdOrSlugLeagues =
  os.getVideogamesVideogameIdOrSlugLeagues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideogamesVideogameIdOrSlugSeries = os.getVideogamesVideogameIdOrSlugSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVideogamesVideogameIdOrSlugTournaments =
  os.getVideogamesVideogameIdOrSlugTournaments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideogamesVideogameIdOrSlugVersions =
  os.getVideogamesVideogameIdOrSlugVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
