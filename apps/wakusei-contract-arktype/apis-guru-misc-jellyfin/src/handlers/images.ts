import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImagesGeneral = os.getImagesGeneral.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesGeneralNameType = os.getImagesGeneralNameType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesMediaInfo = os.getImagesMediaInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesMediaInfoThemeName = os.getImagesMediaInfoThemeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesRatings = os.getImagesRatings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesRatingsThemeName = os.getImagesRatingsThemeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesRemote = os.getImagesRemote.handler(async ({ input }) => { throw new Error('Not implemented') })
