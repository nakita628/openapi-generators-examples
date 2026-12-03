import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTopAnime = os.getTopAnime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopManga = os.getTopManga.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopPeople = os.getTopPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopCharacters = os.getTopCharacters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopReviews = os.getTopReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
