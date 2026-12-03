import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArtists = os.getArtists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArtistsName = os.getArtistsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArtistsAlbumArtists = os.getArtistsAlbumArtists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArtistsNameImagesImageTypeImageIndex =
  os.getArtistsNameImagesImageTypeImageIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArtistsItemIdInstantMix = os.getArtistsItemIdInstantMix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArtistsItemIdSimilar = os.getArtistsItemIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
