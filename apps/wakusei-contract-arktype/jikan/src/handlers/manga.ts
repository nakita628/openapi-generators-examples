import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMangaIdFull = os.getMangaIdFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaId = os.getMangaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdCharacters = os.getMangaIdCharacters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdNews = os.getMangaIdNews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdForum = os.getMangaIdForum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdPictures = os.getMangaIdPictures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdStatistics = os.getMangaIdStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdMoreinfo = os.getMangaIdMoreinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdRecommendations = os.getMangaIdRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMangaIdUserupdates = os.getMangaIdUserupdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdReviews = os.getMangaIdReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdRelations = os.getMangaIdRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMangaIdExternal = os.getMangaIdExternal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManga = os.getManga.handler(async ({ input }) => { throw new Error('Not implemented') })
