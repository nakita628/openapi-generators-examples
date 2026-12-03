import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStickersRandom = os.getStickersRandom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStickersSearch = os.getStickersSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStickersTranslate = os.getStickersTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStickersTrending = os.getStickersTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
