import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGifs = os.getGifs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGifsRandom = os.getGifsRandom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGifsSearch = os.getGifsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGifsTranslate = os.getGifsTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGifsTrending = os.getGifsTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGifsGifId = os.getGifsGifId.handler(async ({ input }) => { throw new Error('Not implemented') })
