import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMusicGenres = os.getMusicGenres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMusicGenresGenreName = os.getMusicGenresGenreName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMusicGenresIdInstantMix = os.getMusicGenresIdInstantMix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMusicGenresNameImagesImageType = os.getMusicGenresNameImagesImageType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMusicGenresNameImagesImageTypeImageIndex =
  os.getMusicGenresNameImagesImageTypeImageIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMusicGenresNameInstantMix = os.getMusicGenresNameInstantMix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
