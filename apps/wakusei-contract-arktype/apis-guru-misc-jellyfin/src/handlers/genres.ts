import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGenres = os.getGenres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenresGenreName = os.getGenresGenreName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenresNameImagesImageType = os.getGenresNameImagesImageType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGenresNameImagesImageTypeImageIndex =
  os.getGenresNameImagesImageTypeImageIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
